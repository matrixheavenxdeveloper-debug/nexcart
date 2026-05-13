import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect, admin } from '../middleware/auth.js';

const router = Router();

// GET all categories
router.get('/', async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      where: { isActive: true, parentId: null },
      orderBy: { order: 'asc' },
      include: {
        children: { where: { isActive: true } },
        _count: { select: { products: true } },
      },
    });
    res.json({ success: true, data: categories });
  } catch (err) { next(err); }
});

// CREATE category (admin)
router.post('/', protect, admin, async (req, res, next) => {
  try {
    const { name, icon, image, description, gradient, color, parentId } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    const category = await prisma.category.create({ data: { name, slug, icon, image, description, gradient, color, parentId } });
    res.status(201).json({ success: true, data: category });
  } catch (err) { next(err); }
});

// UPDATE category (admin)
router.put('/:id', protect, admin, async (req, res, next) => {
  try {
    const category = await prisma.category.update({ where: { id: req.params.id }, data: req.body });
    res.json({ success: true, data: category });
  } catch (err) { next(err); }
});

// DELETE category (admin)
router.delete('/:id', protect, admin, async (req, res, next) => {
  try {
    await prisma.category.update({ where: { id: req.params.id }, data: { isActive: false } });
    res.json({ success: true, message: 'Category deactivated' });
  } catch (err) { next(err); }
});

export default router;
