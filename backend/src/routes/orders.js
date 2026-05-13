import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import prisma from '../lib/prisma.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

// ─── Create Order ─────────────────────────────────────────────────────────────
router.post('/', protect, async (req, res, next) => {
  try {
    const { addressId, paymentMethod, items, couponCode, notes } = req.body;

    // Validate items & calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) return res.status(404).json({ success: false, error: `Product ${item.productId} not found` });
      if (product.stock < item.quantity) return res.status(400).json({ success: false, error: `Insufficient stock for ${product.name}` });

      const price = product.isFlashSale && product.flashSalePrice ? product.flashSalePrice : product.price;
      subtotal += price * item.quantity;
      orderItems.push({ productId: item.productId, quantity: item.quantity, price, selectedColor: item.selectedColor, selectedSize: item.selectedSize });
    }

    // Apply coupon
    let couponDiscount = 0;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({ where: { code: couponCode.toUpperCase() } });
      if (coupon && coupon.isActive && new Date() < coupon.expiresAt) {
        if (!coupon.minOrder || subtotal >= coupon.minOrder) {
          if (coupon.type === 'PERCENTAGE') couponDiscount = (subtotal * coupon.value) / 100;
          else if (coupon.type === 'FIXED') couponDiscount = coupon.value;
          if (coupon.maxDiscount) couponDiscount = Math.min(couponDiscount, coupon.maxDiscount);
          await prisma.coupon.update({ where: { id: coupon.id }, data: { usedCount: { increment: 1 } } });
        }
      }
    }

    const deliveryFee = subtotal >= 499 ? 0 : 49;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + deliveryFee + tax - couponDiscount;

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber: `NC-${Date.now()}-${uuidv4().slice(0, 4).toUpperCase()}`,
        userId: req.user.id,
        addressId,
        paymentMethod: paymentMethod.toUpperCase(),
        subtotal, deliveryFee, tax, total,
        couponCode, couponDiscount,
        notes,
        items: { create: orderItems },
        timeline: {
          create: { status: 'PENDING', message: 'Order placed successfully. Awaiting payment confirmation.' }
        },
      },
      include: { items: { include: { product: true } }, address: true },
    });

    // Reduce stock
    for (const item of orderItems) {
      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity }, sold: { increment: item.quantity } },
      });
    }

    // Loyalty points (+1 per 100 spent)
    await prisma.user.update({
      where: { id: req.user.id },
      data: { loyaltyPoints: { increment: Math.floor(total / 100) } },
    });

    // Create notification
    await prisma.notification.create({
      data: {
        userId: req.user.id,
        title: 'Order Placed! 🎉',
        message: `Your order #${order.orderNumber} has been placed successfully.`,
        type: 'ORDER',
        link: `/orders/${order.id}`,
      },
    });

    // Real-time event
    const io = req.app.get('io');
    io?.to(`user-${req.user.id}`).emit('order-placed', { orderId: order.id, orderNumber: order.orderNumber, total });
    io?.to('admin-room').emit('new-order', { orderId: order.id, total, userId: req.user.id });

    res.status(201).json({ success: true, data: order, message: 'Order placed successfully! 🎉' });
  } catch (err) { next(err); }
});

// ─── Get user orders ──────────────────────────────────────────────────────────
router.get('/my', protect, async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const where = { userId: req.user.id };
    if (status) where.status = status.toUpperCase();
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where, orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit),
        include: {
          items: { include: { product: { select: { id: true, name: true, images: true, slug: true } } }, take: 3 },
          address: true,
          timeline: { orderBy: { createdAt: 'desc' }, take: 1 },
        },
      }),
      prisma.order.count({ where }),
    ]);
    res.json({ success: true, data: orders, pagination: { page: parseInt(page), total, pages: Math.ceil(total / parseInt(limit)) } });
  } catch (err) { next(err); }
});

// ─── Get single order ─────────────────────────────────────────────────────────
router.get('/:id', protect, async (req, res, next) => {
  try {
    const order = await prisma.order.findFirst({
      where: { id: req.params.id, userId: req.user.id },
      include: {
        items: { include: { product: true } },
        address: true,
        timeline: { orderBy: { createdAt: 'asc' } },
      },
    });
    if (!order) return res.status(404).json({ success: false, error: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (err) { next(err); }
});

// ─── Cancel order ─────────────────────────────────────────────────────────────
router.patch('/:id/cancel', protect, async (req, res, next) => {
  try {
    const order = await prisma.order.findFirst({ where: { id: req.params.id, userId: req.user.id } });
    if (!order) return res.status(404).json({ success: false, error: 'Order not found' });
    if (!['PENDING', 'CONFIRMED'].includes(order.status)) {
      return res.status(400).json({ success: false, error: 'Cannot cancel order in current status' });
    }
    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: 'CANCELLED',
        timeline: { create: { status: 'CANCELLED', message: 'Order cancelled by customer.' } },
      },
    });
    res.json({ success: true, message: 'Order cancelled successfully' });
  } catch (err) { next(err); }
});

// ─── Admin: update order status ───────────────────────────────────────────────
router.patch('/:id/status', protect, admin, async (req, res, next) => {
  try {
    const { status, message, location, trackingNumber } = req.body;
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data: {
        status: status.toUpperCase(),
        ...(trackingNumber && { trackingNumber }),
        timeline: { create: { status: status.toUpperCase(), message, location } },
      },
    });
    const io = req.app.get('io');
    io?.to(`user-${order.userId}`).emit('order-update', { orderId: order.id, status, message });
    res.json({ success: true, data: order, message: 'Order status updated' });
  } catch (err) { next(err); }
});

export default router;
