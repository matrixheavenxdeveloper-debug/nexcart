import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/me', protect, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { addresses: true },
      omit: { password: true, refreshToken: true },
    });
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
});

// Addresses CRUD
router.post('/address', protect, async (req, res, next) => {
  try {
    if (req.body.isDefault) await prisma.address.updateMany({ where: { userId: req.user.id }, data: { isDefault: false } });
    const address = await prisma.address.create({ data: { ...req.body, userId: req.user.id } });
    res.status(201).json({ success: true, data: address });
  } catch (err) { next(err); }
});

router.put('/address/:id', protect, async (req, res, next) => {
  try {
    if (req.body.isDefault) await prisma.address.updateMany({ where: { userId: req.user.id }, data: { isDefault: false } });
    const address = await prisma.address.update({ where: { id: req.params.id }, data: req.body });
    res.json({ success: true, data: address });
  } catch (err) { next(err); }
});

router.delete('/address/:id', protect, async (req, res, next) => {
  try {
    await prisma.address.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ success: true, message: 'Address removed' });
  } catch (err) { next(err); }
});

// Wishlist
router.get('/wishlist', protect, async (req, res, next) => {
  try {
    const items = await prisma.wishlist.findMany({
      where: { userId: req.user.id },
      include: { product: { include: { category: { select: { name: true, slug: true } } } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: items.map(i => i.product) });
  } catch (err) { next(err); }
});

router.post('/wishlist/:productId', protect, async (req, res, next) => {
  try {
    const existing = await prisma.wishlist.findUnique({ where: { userId_productId: { userId: req.user.id, productId: req.params.productId } } });
    if (existing) {
      await prisma.wishlist.delete({ where: { id: existing.id } });
      return res.json({ success: true, added: false, message: 'Removed from wishlist' });
    }
    await prisma.wishlist.create({ data: { userId: req.user.id, productId: req.params.productId } });
    res.json({ success: true, added: true, message: 'Added to wishlist ❤️' });
  } catch (err) { next(err); }
});

export default router;
