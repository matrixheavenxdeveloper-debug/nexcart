import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Zap, Eye, TrendingUp } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useUIStore } from '../../store/uiStore';
import { formatPrice, getDeliveryDate, cn } from '../../lib/utils';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  view?: 'grid' | 'list';
}

export default function ProductCard({ product, view = 'grid' }: ProductCardProps) {
  const [imgIdx, setImgIdx] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem, isInCart } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { setQuickViewProduct } = useUIStore();

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const price = product.isFlashSale && product.flashSalePrice ? product.flashSalePrice : product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewProduct(product);
  };

  if (view === 'list') {
    return (
      <Link to={`/product/${product.slug}`}>
        <motion.div
          whileHover={{ y: -2 }}
          className="card flex gap-4 p-4 group"
        >
          <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-dark-800">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            {product.discount > 0 && (
              <span className="absolute top-1 left-1 badge bg-red-500 text-white text-[10px] font-bold">-{product.discount}%</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500 font-medium">{product.brand}</p>
            <h3 className="font-medium text-sm mt-0.5 line-clamp-2 group-hover:text-gold-400 transition-colors">{product.name}</h3>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
              <span className="text-xs font-semibold">{product.rating}</span>
              <span className="text-xs text-gray-500">({product.reviewCount.toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="font-bold text-gold-400">{formatPrice(price)}</span>
              {price < product.originalPrice && (
                <span className="text-xs text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            <p className="text-xs text-emerald-400 mt-1">
              {product.freeDelivery ? 'FREE Delivery' : `Delivery by ${getDeliveryDate(product.deliveryDays)}`}
            </p>
          </div>
          <button onClick={handleAddToCart} className="flex-shrink-0 btn-primary py-2 px-4 self-center text-xs">
            {inCart ? 'Go to Cart' : 'Add to Cart'}
          </button>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link to={`/product/${product.slug}`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="product-card group h-full flex flex-col"
        onMouseEnter={() => product.images[1] && setImgIdx(1)}
        onMouseLeave={() => setImgIdx(0)}
      >
        {/* Image */}
        <div className="relative overflow-hidden bg-dark-800 aspect-square">
          <img
            src={product.images[imgIdx] || product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.discount > 0 && (
              <span className="badge bg-red-500 text-white text-[10px] font-black px-1.5">-{product.discount}%</span>
            )}
            {product.isFlashSale && (
              <span className="badge bg-gradient-to-r from-gold-500 to-orange-500 text-dark-950 text-[10px] font-black px-1.5">
                <Zap className="w-2.5 h-2.5 inline mr-0.5" />SALE
              </span>
            )}
            {product.isFeatured && (
              <span className="badge bg-violet-500/80 text-white text-[10px] font-black px-1.5">Featured</span>
            )}
            {product.stock <= 5 && product.stock > 0 && (
              <span className="badge bg-orange-500/80 text-white text-[10px] font-black px-1.5">Only {product.stock} left</span>
            )}
          </div>

          {/* Action buttons */}
          <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleWishlist}
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-lg',
                inWishlist
                  ? 'bg-red-500 text-white'
                  : 'bg-dark-900/90 text-gray-400 hover:text-red-400 hover:bg-dark-800'
              )}
            >
              <Heart className={cn('w-4 h-4', inWishlist && 'fill-current')} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleQuickView}
              className="w-8 h-8 rounded-full bg-dark-900/90 text-gray-400 hover:text-gold-400 hover:bg-dark-800 flex items-center justify-center transition-all shadow-lg"
            >
              <Eye className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Out of stock overlay */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-dark-950/80 flex items-center justify-center">
              <span className="text-sm font-bold text-gray-400 border border-gray-600 rounded-lg px-3 py-1">Out of Stock</span>
            </div>
          )}

          {/* Color variants dots */}
          {product.colors && product.colors.length > 1 && (
            <div className="absolute bottom-2 left-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {product.colors.slice(0, 4).map((color) => (
                <div key={color} className="w-3 h-3 rounded-full border border-white/30 bg-gray-400" style={{ backgroundColor: color.toLowerCase().replace(' ', '') === 'spaceblack' ? '#1a1a1a' : color.toLowerCase().replace(' ', '') === 'titaniumblack' ? '#2a2a2a' : color.toLowerCase() }} />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3 flex flex-col flex-1">
          <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">{product.brand}</p>
          <h3 className="text-sm font-medium text-gray-200 mt-0.5 line-clamp-2 group-hover:text-white transition-colors leading-snug">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex">
              {[1,2,3,4,5].map(i => (
                <Star
                  key={i}
                  className={cn('w-3 h-3', i <= Math.round(product.rating) ? 'text-gold-400 fill-gold-400' : 'text-dark-600')}
                />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">({product.reviewCount.toLocaleString()})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-base text-gold-400">{formatPrice(price)}</span>
            {price < product.originalPrice && (
              <>
                <span className="text-xs text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
              </>
            )}
          </div>

          {/* Delivery */}
          <p className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
            <TrendingUp className="w-2.5 h-2.5" />
            {product.freeDelivery ? 'FREE Delivery' : `Delivery in ${product.deliveryDays} days`}
          </p>

          {/* Add to Cart */}
          <div className="mt-3 flex-1 flex items-end">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={cn(
                'w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold transition-all',
                addedToCart
                  ? 'bg-emerald-500 text-white'
                  : inCart
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30 hover:bg-gold-500/30'
                  : 'bg-dark-700 text-gray-300 hover:bg-gold-500 hover:text-dark-950 border border-dark-600 hover:border-gold-500',
                product.stock === 0 && 'opacity-50 cursor-not-allowed'
              )}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              {addedToCart ? 'Added! ✓' : inCart ? 'Go to Cart' : 'Add to Cart'}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
