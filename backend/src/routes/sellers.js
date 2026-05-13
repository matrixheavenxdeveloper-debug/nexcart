import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

// Register as seller
router.post('/register', protect, async (req, res, next) => {
  try {
    const { storeName, description, gstNumber, bankName, accountNumber, ifscCode, accountHolder } = req.body;
    const existing = await prisma.seller.findUnique({ where: { userId: req.user.id } });
    if (existing) return res.status(409).json({ success: false, error: 'Seller account already exists' });

    const storeSlug = storeName.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now();
    const seller = await prisma.seller.create({
      data: { userId: req.user.id, storeName, storeSlug, description, gstNumber, bankName, accountNumber, ifscCode, accountHolder },
    });
    await prisma.user.update({ where: { id: req.user.id }, data: { role: 'SELLER' } });
    res.status(201).json({ success: true, data: seller, message: 'Seller account created! Under review 🎉' });
  } catch (err) { next(err); }
});

// Get seller dashboard stats
router.get('/dashboard', protect, async (req, res, next) => {
  try {
    const seller = await prisma.seller.findUnique({ where: { userId: req.user.id } });
    if (!seller) return res.status(404).json({ success: false, error: 'Seller account not found' });

    const [totalProducts, totalSales, revenue] = await Promise.all([
      prisma.product.count({ where: { sellerId: seller.id } }),
      prisma.orderItem.count({ where: { product: { sellerId: seller.id } } }),
      prisma.orderItem.aggregate({ where: { product: { sellerId: seller.id }, order: { paymentStatus: 'PAID' } }, _sum: { price: true } }),
    ]);
    res.json({ success: true, data: { totalProducts, totalSales, revenue: revenue._sum.price || 0, rating: seller.rating } });
  } catch (err) { next(err); }
});

// Get seller products
router.get('/products', protect, async (req, res, next) => {
  try {
    const seller = await prisma.seller.findUnique({ where: { userId: req.user.id } });
    if (!seller) return res.status(404).json({ success: false, error: 'Seller not found' });
    const products = await prisma.product.findMany({ where: { sellerId: seller.id }, orderBy: { createdAt: 'desc' }, include: { category: true } });
    res.json({ success: true, data: products });
  } catch (err) { next(err); }
});

// Get seller by store slug (public)
router.get('/:slug', async (req, res, next) => {
  try {
    const seller = await prisma.seller.findUnique({
      where: { storeSlug: req.params.slug },
      include: {
        user: { select: { name: true, avatar: true, createdAt: true } },
        products: { where: { isActive: true }, take: 20, orderBy: { sold: 'desc' } },
        _count: { select: { products: true } },
      },
    });
    if (!seller) return res.status(404).json({ success: false, error: 'Store not found' });
    res.json({ success: true, data: seller });
  } catch (err) { next(err); }
});

// Admin: verify seller
router.patch('/:id/verify', protect, admin, async (req, res, next) => {
  try {
    const seller = await prisma.seller.update({ where: { id: req.params.id }, data: { isVerified: req.body.isVerified } });
    res.json({ success: true, data: seller });
  } catch (err) { next(err); }
});

export default router;
