import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

// Validate coupon
router.post('/validate', protect, async (req, res, next) => {
  try {
    const { code, orderAmount } = req.body;
    const coupon = await prisma.coupon.findUnique({ where: { code: code.toUpperCase() } });
    if (!coupon || !coupon.isActive) return res.status(404).json({ success: false, error: 'Invalid coupon code' });
    if (new Date() > coupon.expiresAt) return res.status(400).json({ success: false, error: 'Coupon has expired' });
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) return res.status(400).json({ success: false, error: 'Coupon usage limit reached' });
    if (coupon.minOrder && orderAmount < coupon.minOrder) return res.status(400).json({ success: false, error: `Minimum order ₹${coupon.minOrder} required` });

    let discount = 0;
    if (coupon.type === 'PERCENTAGE') discount = (orderAmount * coupon.value) / 100;
    else if (coupon.type === 'FIXED') discount = coupon.value;
    if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);

    res.json({ success: true, data: { coupon, discount: Math.round(discount) }, message: `Coupon applied! You save ₹${Math.round(discount)} 🎉` });
  } catch (err) { next(err); }
});

// Get all coupons (admin)
router.get('/', protect, admin, async (req, res, next) => {
  try {
    const coupons = await prisma.coupon.findMany({ orderBy: { createdAt: 'desc' } });
    res.json({ success: true, data: coupons });
  } catch (err) { next(err); }
});

// Create coupon (admin)
router.post('/', protect, admin, async (req, res, next) => {
  try {
    const coupon = await prisma.coupon.create({ data: { ...req.body, code: req.body.code.toUpperCase() } });
    res.status(201).json({ success: true, data: coupon, message: 'Coupon created' });
  } catch (err) { next(err); }
});

// Deactivate coupon
router.patch('/:id/deactivate', protect, admin, async (req, res, next) => {
  try {
    const coupon = await prisma.coupon.update({ where: { id: req.params.id }, data: { isActive: false } });
    res.json({ success: true, data: coupon });
  } catch (err) { next(err); }
});

export default router;
