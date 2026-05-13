import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2, Plus, Minus, Tag, ArrowRight, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../lib/utils';
import { useState } from 'react';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart, getSubtotal } = useCartStore();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = getSubtotal();
  const deliveryFee = subtotal >= 499 ? 0 : 49;
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + deliveryFee - discount;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'WELCOME20') setCouponApplied(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-dark-900 border-l border-dark-800 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-dark-800">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-gold-400" />
                <h2 className="font-display font-bold text-lg">My Cart</h2>
                <span className="badge-gold">{items.length} items</span>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button onClick={clearCart} className="text-xs text-red-400 hover:text-red-300 transition-colors">
                    Clear All
                  </button>
                )}
                <button onClick={closeCart} className="btn-ghost p-2 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-dark-800 flex items-center justify-center">
                    <ShoppingCart className="w-8 h-8 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-300">Your cart is empty</p>
                    <p className="text-sm text-gray-500 mt-1">Add products to get started</p>
                  </div>
                  <Link to="/products" onClick={closeCart} className="btn-primary">
                    Start Shopping
                  </Link>
                </div>
              ) : (
                items.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-3 p-3 rounded-xl bg-dark-800 border border-dark-700"
                  >
                    <Link to={`/product/${item.product.slug}`} onClick={closeCart} className="flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product.slug}`} onClick={closeCart}>
                        <p className="text-sm font-medium line-clamp-2 hover:text-gold-400 transition-colors">
                          {item.product.name}
                        </p>
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        {item.selectedColor && (
                          <span className="text-[10px] text-gray-400 bg-dark-700 px-1.5 py-0.5 rounded">{item.selectedColor}</span>
                        )}
                        {item.selectedSize && (
                          <span className="text-[10px] text-gray-400 bg-dark-700 px-1.5 py-0.5 rounded">{item.selectedSize}</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <span className="font-bold text-gold-400">{formatPrice(item.price)}</span>
                          {item.price < item.product.originalPrice && (
                            <span className="text-xs text-gray-500 line-through ml-1">
                              {formatPrice(item.product.originalPrice)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 bg-dark-700 rounded-lg p-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center hover:text-red-400 transition-colors rounded"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center hover:text-gold-400 transition-colors rounded"
                              disabled={item.quantity >= item.product.stock}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-dark-800 p-4 space-y-4">
                {/* Coupon */}
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-dark-800 border border-dark-700 rounded-xl px-3 py-2">
                    <Tag className="w-4 h-4 text-gold-500" />
                    <input
                      value={coupon}
                      onChange={e => setCoupon(e.target.value)}
                      placeholder="Enter coupon code"
                      className="bg-transparent text-sm outline-none flex-1 text-white placeholder:text-gray-500"
                    />
                  </div>
                  <button
                    onClick={applyCoupon}
                    className="px-4 py-2 rounded-xl bg-gold-500/20 text-gold-400 text-sm font-semibold border border-gold-500/30 hover:bg-gold-500/30 transition-all"
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && (
                  <div className="flex items-center gap-2 text-sm text-emerald-400">
                    <Gift className="w-4 h-4" />
                    Coupon applied! You saved {formatPrice(discount)}
                  </div>
                )}
                {/* Summary */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal ({items.length} items)</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {deliveryFee === 0 ? (
                    <div className="flex justify-between text-emerald-400">
                      <span>Delivery</span>
                      <span>FREE 🎉</span>
                    </div>
                  ) : (
                    <div className="flex justify-between text-gray-400">
                      <span>Delivery</span>
                      <span>{formatPrice(deliveryFee)}</span>
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Coupon Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-base border-t border-dark-700 pt-2">
                    <span>Total</span>
                    <span className="text-gold-400">{formatPrice(total)}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="btn-primary w-full justify-center py-3 text-base"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  onClick={closeCart}
                  className="btn-ghost w-full justify-center text-sm"
                >
                  Continue Shopping
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
