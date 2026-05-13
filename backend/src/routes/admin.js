import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

// Dashboard stats
router.get('/stats', protect, admin, async (req, res, next) => {
  try {
    const [totalUsers, totalOrders, totalProducts, totalSellers, revenueData] = await Promise.all([
      prisma.user.count(),
      prisma.order.count(),
      prisma.product.count({ where: { isActive: true } }),
      prisma.seller.count({ where: { isVerified: true } }),
      prisma.order.aggregate({ where: { paymentStatus: 'PAID' }, _sum: { total: true } }),
    ]);
    const totalRevenue = revenueData._sum.total || 0;
    res.json({ success: true, data: { totalUsers, totalOrders, totalProducts, totalSellers, totalRevenue } });
  } catch (err) { next(err); }
});

// Get all users
router.get('/users', protect, admin, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, role, search } = req.query;
    const where = {};
    if (role) where.role = role.toUpperCase();
    if (search) where.OR = [{ name: { contains: search, mode: 'insensitive' } }, { email: { contains: search, mode: 'insensitive' } }];
    const [users, total] = await Promise.all([
      prisma.user.findMany({ where, skip: (parseInt(page) - 1) * parseInt(limit), take: parseInt(limit), orderBy: { createdAt: 'desc' }, select: { id: true, name: true, email: true, phone: true, role: true, isActive: true, isVerified: true, loyaltyPoints: true, createdAt: true, _count: { select: { orders: true } } } }),
      prisma.user.count({ where }),
    ]);
    res.json({ success: true, data: users, pagination: { page: parseInt(page), total, pages: Math.ceil(total / parseInt(limit)) } });
  } catch (err) { next(err); }
});

// Ban/Unban user
router.patch('/users/:id/ban', protect, admin, async (req, res, next) => {
  try {
    const { isActive } = req.body;
    const user = await prisma.user.update({ where: { id: req.params.id }, data: { isActive } });
    res.json({ success: true, data: user, message: `User ${isActive ? 'activated' : 'banned'}` });
  } catch (err) { next(err); }
});

// Get all orders (admin)
router.get('/orders', protect, admin, async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const where = status ? { status: status.toUpperCase() } : {};
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where, skip: (parseInt(page) - 1) * parseInt(limit), take: parseInt(limit),
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { name: true, email: true } }, items: { take: 1, include: { product: { select: { name: true, images: true } } } } },
      }),
      prisma.order.count({ where }),
    ]);
    res.json({ success: true, data: orders, pagination: { page: parseInt(page), total, pages: Math.ceil(total / parseInt(limit)) } });
  } catch (err) { next(err); }
});

// Broadcast notification
router.post('/broadcast', protect, admin, async (req, res, next) => {
  try {
    const { title, message, type = 'SYSTEM' } = req.body;
    const users = await prisma.user.findMany({ where: { isActive: true }, select: { id: true } });
    await prisma.notification.createMany({
      data: users.map(u => ({ userId: u.id, title, message, type })),
    });
    const io = req.app.get('io');
    io?.emit('broadcast', { title, message, type });
    res.json({ success: true, message: `Broadcast sent to ${users.length} users` });
  } catch (err) { next(err); }
});

// Revenue chart data
router.get('/analytics/revenue', protect, admin, async (req, res, next) => {
  try {
    const orders = await prisma.order.groupBy({
      by: ['createdAt'],
      where: { paymentStatus: 'PAID', createdAt: { gte: new Date(Date.now() - 30 * 24 * 3600000) } },
      _sum: { total: true },
      _count: true,
    });
    res.json({ success: true, data: orders });
  } catch (err) { next(err); }
});

export default router;
