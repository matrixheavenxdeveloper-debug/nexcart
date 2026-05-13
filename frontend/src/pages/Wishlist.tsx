import { Helmet } from 'react-helmet-async';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const { addItem } = useCartStore();
  return (
    <>
      <Helmet><title>My Wishlist — NexCart</title></Helmet>
      <div className="max-w-screen-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-display font-bold mb-6 flex items-center gap-2">
          <Heart className="w-6 h-6 text-red-400 fill-red-400" /> My Wishlist
          <span className="badge-gold ml-2">{items.length}</span>
        </h1>
        {items.length === 0 ? (
          <div className="text-center py-24">
            <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-xl font-semibold text-gray-400">Your wishlist is empty</p>
            <p className="text-sm text-gray-600 mt-1 mb-6">Save items you love and shop them anytime</p>
            <Link to="/products" className="btn-primary mx-auto">Browse Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <AnimatePresence>
              {items.map(product => (
                <motion.div key={product.id} layout exit={{ opacity: 0, scale: 0.8 }} className="card group relative">
                  <Link to={`/product/${product.slug}`}>
                    <div className="aspect-square overflow-hidden bg-dark-800">
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-3">
                      <p className="text-xs text-gray-500">{product.brand}</p>
                      <p className="text-sm font-medium line-clamp-2 mt-0.5 group-hover:text-gold-400 transition-colors">{product.name}</p>
                      <p className="font-bold text-gold-400 mt-1">{formatPrice(product.price)}</p>
                    </div>
                  </Link>
                  <div className="p-3 pt-0 flex gap-2">
                    <button onClick={() => addItem(product)} className="flex-1 btn-primary py-2 text-xs justify-center gap-1">
                      <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                    </button>
                    <button onClick={() => removeItem(product.id)} className="w-9 h-9 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </>
  );
}
