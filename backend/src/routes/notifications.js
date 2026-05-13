import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect } from '../middleware/auth.js';

const router = Router();

// GET my notifications
router.get('/', protect, async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const [notifications, total, unreadCount] = await Promise.all([
      prisma.notification.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit),
        take: parseInt(limit),
      }),
      prisma.notification.count({ where: { userId: req.user.id } }),
      prisma.notification.count({ where: { userId: req.user.id, isRead: false } }),
    ]);
    res.json({ success: true, data: notifications, unreadCount, pagination: { page: parseInt(page), total } });
  } catch (err) { next(err); }
});

// Mark as read
router.patch('/:id/read', protect, async (req, res, next) => {
  try {
    await prisma.notification.update({ where: { id: req.params.id, userId: req.user.id }, data: { isRead: true } });
    res.json({ success: true });
  } catch (err) { next(err); }
});

// Mark all as read
router.patch('/read-all', protect, async (req, res, next) => {
  try {
    await prisma.notification.updateMany({ where: { userId: req.user.id, isRead: false }, data: { isRead: true } });
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) { next(err); }
});

// Delete notification
router.delete('/:id', protect, async (req, res, next) => {
  try {
    await prisma.notification.delete({ where: { id: req.params.id, userId: req.user.id } });
    res.json({ success: true });
  } catch (err) { next(err); }
});

export default router;
