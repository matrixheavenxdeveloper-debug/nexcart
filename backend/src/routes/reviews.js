import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect } from '../middleware/auth.js';

const router = Router();

// GET reviews for a product
router.get('/product/:productId', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, rating } = req.query;
    const where = { productId: req.params.productId };
    if (rating) where.rating = parseInt(rating);
    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where, orderBy: { createdAt: 'desc' },
        skip: (parseInt(page) - 1) * parseInt(limit), take: parseInt(limit),
        include: { user: { select: { id: true, name: true, avatar: true } } },
      }),
      prisma.review.count({ where }),
    ]);
    res.json({ success: true, data: reviews, pagination: { page: parseInt(page), total, pages: Math.ceil(total / parseInt(limit)) } });
  } catch (err) { next(err); }
});

// CREATE review
router.post('/', protect, async (req, res, next) => {
  try {
    const { productId, rating, title, comment, images } = req.body;
    const existing = await prisma.review.findUnique({ where: { userId_productId: { userId: req.user.id, productId } } });
    if (existing) return res.status(409).json({ success: false, error: 'You have already reviewed this product' });

    const review = await prisma.review.create({
      data: { userId: req.user.id, productId, rating, title, comment, images: images || [] },
      include: { user: { select: { id: true, name: true, avatar: true } } },
    });

    // Update product rating
    const stats = await prisma.review.aggregate({ where: { productId }, _avg: { rating: true }, _count: true });
    await prisma.product.update({
      where: { id: productId },
      data: { rating: Math.round((stats._avg.rating || 0) * 10) / 10, reviewCount: stats._count },
    });

    res.status(201).json({ success: true, data: review, message: 'Review submitted! Thank you 🙏' });
  } catch (err) { next(err); }
});

// Mark review helpful
router.patch('/:id/helpful', protect, async (req, res, next) => {
  try {
    const review = await prisma.review.update({ where: { id: req.params.id }, data: { helpful: { increment: 1 } } });
    res.json({ success: true, data: review });
  } catch (err) { next(err); }
});

// DELETE review
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const review = await prisma.review.findUnique({ where: { id: req.params.id } });
    if (!review) return res.status(404).json({ success: false, error: 'Review not found' });
    if (review.userId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, error: 'Not authorized' });
    }
    await prisma.review.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) { next(err); }
});

export default router;
