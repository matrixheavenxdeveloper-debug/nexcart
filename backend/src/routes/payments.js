import { Router } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import prisma from '../lib/prisma.js';
import { protect } from '../middleware/auth.js';

const router = Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ─── Create Razorpay Order ────────────────────────────────────────────────────
router.post('/create-order', protect, async (req, res, next) => {
  try {
    const { amount, currency = 'INR', orderId } = req.body;
    const options = {
      amount: Math.round(amount * 100), // paise
      currency,
      receipt: `receipt_${orderId}_${Date.now()}`,
      notes: { userId: req.user.id, orderId },
    };
    const razorpayOrder = await razorpay.orders.create(options);
    res.json({
      success: true,
      data: {
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID,
      },
    });
  } catch (err) { next(err); }
});

// ─── Verify Payment ───────────────────────────────────────────────────────────
router.post('/verify', protect, async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, error: 'Payment verification failed' });
    }

    // Update order payment status
    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: 'PAID',
        status: 'CONFIRMED',
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
      },
    });

    // Add timeline entry
    await prisma.orderTimeline.create({
      data: {
        orderId: order.id,
        status: 'CONFIRMED',
        message: 'Payment received. Order confirmed and being processed.',
      },
    });

    // Real-time notification via Socket.IO
    const io = req.app.get('io');
    io?.to(`user-${req.user.id}`).emit('order-update', {
      orderId: order.id,
      status: 'CONFIRMED',
      message: '✅ Payment successful! Order confirmed.',
    });

    res.json({ success: true, data: order, message: 'Payment verified successfully!' });
  } catch (err) { next(err); }
});

// ─── Webhook (Razorpay) ───────────────────────────────────────────────────────
router.post('/webhook', async (req, res, next) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const body = JSON.stringify(req.body);
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (signature !== expectedSignature) {
      return res.status(400).json({ success: false, error: 'Invalid webhook signature' });
    }

    const event = req.body.event;
    if (event === 'payment.captured') {
      console.log('💰 Payment captured:', req.body.payload.payment.entity.id);
    }
    if (event === 'refund.created') {
      console.log('↩️ Refund created:', req.body.payload.refund.entity.id);
    }

    res.json({ success: true });
  } catch (err) { next(err); }
});

export default router;
