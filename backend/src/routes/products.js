import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { protect, admin, seller, optionalAuth } from '../middleware/auth.js';

const router = Router();

// ─── GET all products ─────────────────────────────────────────────────────────
router.get('/', optionalAuth, async (req, res, next) => {
  try {
    const {
      category, brand, search, minPrice, maxPrice, rating,
      inStock, freeDelivery, isFlashSale, isFeatured,
      sortBy = 'popular', page = 1, limit = 20,
    } = req.query;

    const where = { isActive: true };
    if (category) where.category = { slug: category };
    if (brand) where.brand = { in: brand.split(',') };
    if (inStock === 'true') where.stock = { gt: 0 };
    if (freeDelivery === 'true') where.freeDelivery = true;
    if (isFlashSale === 'true') where.isFlashSale = true;
    if (isFeatured === 'true') where.isFeatured = true;
    if (rating) where.rating = { gte: parseFloat(rating) };
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { brand: { contains: search, mode: 'insensitive' } },
        { tags: { has: search.toLowerCase() } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    const orderBy = {
      popular: { sold: 'desc' },
      newest: { createdAt: 'desc' },
      price_asc: { price: 'asc' },
      price_desc: { price: 'desc' },
      rating: { rating: 'desc' },
      discount: { discount: 'desc' },
    }[sortBy] || { sold: 'desc' };

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where, orderBy, skip, take: parseInt(limit),
        include: {
          category: { select: { id: true, name: true, slug: true, icon: true } },
          seller: { select: { id: true, storeName: true, storeSlug: true, rating: true, isVerified: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    res.json({
      success: true,
      data: products,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / parseInt(limit)) },
    });
  } catch (err) { next(err); }
});

// ─── GET single product ───────────────────────────────────────────────────────
router.get('/:slug', optionalAuth, async (req, res, next) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: {
        category: true,
        seller: { include: { user: { select: { name: true, avatar: true } } } },
        reviews: {
          include: { user: { select: { id: true, name: true, avatar: true } } },
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
      },
    });
    if (!product) return res.status(404).json({ success: false, error: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) { next(err); }
});

// ─── CREATE product (seller/admin) ────────────────────────────────────────────
router.post('/', protect, seller, async (req, res, next) => {
  try {
    const { categoryId, ...data } = req.body;
    const sellerRecord = await prisma.seller.findUnique({ where: { userId: req.user.id } });
    if (!sellerRecord && req.user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, error: 'Seller account required' });
    }
    const product = await prisma.product.create({
      data: {
        ...data,
        categoryId,
        sellerId: sellerRecord?.id || req.body.sellerId,
        slug: data.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
      },
      include: { category: true, seller: true },
    });
    res.status(201).json({ success: true, data: product, message: 'Product created successfully' });
  } catch (err) { next(err); }
});

// ─── UPDATE product ───────────────────────────────────────────────────────────
router.put('/:id', protect, seller, async (req, res, next) => {
  try {
    const product = await prisma.product.update({
      where: { id: req.params.id },
      data: req.body,
      include: { category: true },
    });
    res.json({ success: true, data: product, message: 'Product updated' });
  } catch (err) { next(err); }
});

// ─── DELETE product ───────────────────────────────────────────────────────────
router.delete('/:id', protect, admin, async (req, res, next) => {
  try {
    await prisma.product.update({ where: { id: req.params.id }, data: { isActive: false } });
    res.json({ success: true, message: 'Product deactivated' });
  } catch (err) { next(err); }
});

// ─── GET featured products ────────────────────────────────────────────────────
router.get('/featured/list', async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      where: { isFeatured: true, isActive: true },
      take: 12,
      orderBy: { sold: 'desc' },
      include: { category: { select: { name: true, slug: true } } },
    });
    res.json({ success: true, data: products });
  } catch (err) { next(err); }
});

// ─── GET flash sale products ──────────────────────────────────────────────────
router.get('/flash-sale/list', async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      where: { isFlashSale: true, isActive: true, flashSaleEnds: { gt: new Date() } },
      take: 10,
      orderBy: { sold: 'desc' },
    });
    res.json({ success: true, data: products });
  } catch (err) { next(err); }
});

// ─── GET search suggestions ───────────────────────────────────────────────────
router.get('/search/suggestions', async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) return res.json({ success: true, data: [] });
    const products = await prisma.product.findMany({
      where: {
        isActive: true,
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { brand: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: { id: true, name: true, slug: true, images: true, price: true, brand: true },
      take: 8,
    });
    res.json({ success: true, data: products });
  } catch (err) { next(err); }
});

export default router;
