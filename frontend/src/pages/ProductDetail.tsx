import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, Heart, ShoppingCart, Zap, Shield, Truck, RotateCcw,
  Share2, ChevronRight, Plus, Minus, Check, Award, ChevronDown
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../lib/data';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useUIStore } from '../store/uiStore';
import { formatPrice, getDeliveryDate, cn } from '../lib/utils';
import ProductCard from '../components/products/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.slug === slug) || MOCK_PRODUCTS[0];

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'faq'>('specs');
  const [addedToCart, setAddedToCart] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState('');

  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addToRecentlyViewed } = useUIStore();

  useEffect(() => {
    if (product) addToRecentlyViewed(product);
  }, [product?.id]);

  const related = MOCK_PRODUCTS.filter(p => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 5);
  const price = product.isFlashSale && product.flashSalePrice ? product.flashSalePrice : product.price;
  const inWishlist = isInWishlist(product.id);


  const handleAddToCart = () => {
    addItem(product, qty, selectedColor, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, qty, selectedColor, selectedSize);
    navigate('/checkout');
  };

  const checkPincode = () => {
    if (pincode.length === 6) {
      setPincodeResult(`✅ Delivery available by ${getDeliveryDate(product.deliveryDays)}`);
    } else {
      setPincodeResult('❌ Please enter a valid 6-digit pincode');
    }
  };

  const emiAmount = Math.round(price / 12);

  return (
    <>
      <Helmet>
        <title>{product.name} — NexCart</title>
        <meta name="description" content={product.shortDescription || product.description.slice(0, 160)} />
      </Helmet>

      <div className="max-w-screen-2xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6 flex-wrap">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/products" className="hover:text-white">Products</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/products?category=${product.category.slug}`} className="hover:text-white">{product.category.name}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-gray-400 truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 xl:gap-12">
          {/* Images */}
          <div className="space-y-3">
            {/* Main image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-dark-900 border border-dark-800 group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImg}
                  src={product.images[selectedImg]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 badge bg-red-500 text-white font-black px-2.5 py-1">
                  -{product.discount}% OFF
                </span>
              )}
              {product.isFlashSale && (
                <span className="absolute top-4 right-4 badge bg-gradient-to-r from-gold-500 to-orange-500 text-dark-950 font-black">
                  <Zap className="w-3 h-3 inline" /> Flash Sale
                </span>
              )}
              <button
                onClick={() => toggleItem(product)}
                className={cn('absolute bottom-4 right-4 w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg',
                  inWishlist ? 'bg-red-500 text-white' : 'bg-dark-900/90 text-gray-400 hover:text-red-400'
                )}
              >
                <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={cn('flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all',
                    selectedImg === i ? 'border-gold-500 shadow-glow-gold' : 'border-dark-700 hover:border-dark-600'
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="space-y-5">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-1">{product.brand}</p>
                  <h1 className="text-xl md:text-2xl font-display font-bold text-white leading-snug">{product.name}</h1>
                </div>
                <button
                  className="btn-ghost p-2 rounded-xl flex-shrink-0"
                  onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-3 flex-wrap">
                <div className="flex items-center gap-1 bg-dark-800 border border-dark-700 rounded-lg px-2.5 py-1">
                  <span className="text-sm font-bold text-gold-400">{product.rating}</span>
                  <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                </div>
                <span className="text-sm text-gray-400">{product.reviewCount.toLocaleString()} ratings</span>
                <span className="text-sm text-gray-500">{product.sold.toLocaleString()} sold</span>
                {product.stock <= 10 && product.stock > 0 && (
                  <span className="text-xs text-orange-400 font-semibold">Only {product.stock} left!</span>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="bg-dark-900 border border-dark-800 rounded-2xl p-4">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-black text-gold-400">{formatPrice(price)}</span>
                {price < product.originalPrice && (
                  <>
                    <span className="text-lg text-gray-500 line-through">{formatPrice(product.originalPrice)}</span>
                    <span className="badge-red text-sm font-bold">{product.discount}% OFF</span>
                  </>
                )}
              </div>
              {price > 2000 && (
                <p className="text-xs text-emerald-400 mt-1.5 flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  EMI from {formatPrice(emiAmount)}/month • No cost EMI available
                </p>
              )}
              {product.freeDelivery && (
                <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                  <Truck className="w-3 h-3" /> FREE Delivery by {getDeliveryDate(product.deliveryDays)}
                </p>
              )}
            </div>

            {/* Variants */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-sm font-semibold mb-2 text-gray-300">Color: <span className="text-white">{selectedColor}</span></p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn('px-3 py-1.5 rounded-lg border text-xs font-medium transition-all',
                        selectedColor === color
                          ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                          : 'border-dark-700 text-gray-400 hover:border-dark-600 hover:text-white'
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div>
                <p className="text-sm font-semibold mb-2 text-gray-300">Size: <span className="text-white">{selectedSize}</span></p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn('px-3 py-1.5 rounded-lg border text-xs font-medium transition-all min-w-[48px]',
                        selectedSize === size
                          ? 'border-gold-500 bg-gold-500/10 text-gold-400'
                          : 'border-dark-700 text-gray-400 hover:border-dark-600 hover:text-white'
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <p className="text-sm font-semibold text-gray-300">Quantity:</p>
              <div className="flex items-center gap-2 bg-dark-800 border border-dark-700 rounded-xl p-1">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 flex items-center justify-center hover:text-red-400 transition-colors rounded-lg">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-bold text-white">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-8 h-8 flex items-center justify-center hover:text-gold-400 transition-colors rounded-lg" disabled={qty >= product.stock}>
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs text-gray-500">{product.stock} in stock</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={cn('flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all',
                  addedToCart ? 'bg-emerald-500 text-white' : 'btn-secondary'
                )}
              >
                {addedToCart ? <><Check className="w-5 h-5" /> Added!</> : <><ShoppingCart className="w-5 h-5" /> Add to Cart</>}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 btn-primary py-3.5 text-base justify-center"
              >
                <Zap className="w-5 h-5" />
                Buy Now
              </motion.button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Shield, label: 'Secure Pay', sub: 'SSL Encrypted' },
                { icon: RotateCcw, label: `${product.returnDays}d Returns`, sub: 'Easy process' },
                { icon: Award, label: 'Genuine', sub: '100% authentic' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center gap-1 p-3 rounded-xl bg-dark-900 border border-dark-800 text-center">
                  <Icon className="w-4 h-4 text-gold-400" />
                  <p className="text-xs font-semibold text-white">{label}</p>
                  <p className="text-[10px] text-gray-500">{sub}</p>
                </div>
              ))}
            </div>

            {/* Delivery check */}
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-4">
              <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                <Truck className="w-4 h-4 text-gold-400" /> Check Delivery
              </p>
              <div className="flex gap-2">
                <input value={pincode} onChange={e => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="Enter pincode" className="input py-2 text-sm flex-1" />
                <button onClick={checkPincode} className="btn-secondary py-2 px-4 text-sm">Check</button>
              </div>
              {pincodeResult && <p className="text-xs mt-2 text-gray-300">{pincodeResult}</p>}
            </div>

            {/* Seller info */}
            <div className="bg-dark-900 border border-dark-800 rounded-xl p-4">
              <p className="text-xs text-gray-500 mb-2">Sold by</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-lg font-bold text-gold-400 border border-dark-700">
                  {product.seller.storeName[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm flex items-center gap-1.5">
                    {product.seller.storeName}
                    {product.seller.isVerified && <span className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-[9px] text-white font-black">✓</span>}
                  </p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                    <span className="text-xs text-gray-400">{product.seller.rating} • {product.seller.totalSales.toLocaleString()} sales</span>
                  </div>
                </div>
                <Link to={`/seller/${product.seller.storeSlug}`} className="ml-auto text-xs text-gold-400 hover:text-gold-300">Visit Store →</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Specs / Reviews / FAQ */}
        <div className="mt-12">
          <div className="flex gap-1 bg-dark-900 border border-dark-800 rounded-xl p-1 w-full max-w-md mb-6">
            {(['specs', 'reviews', 'faq'] as const).map(t => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={cn('flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all',
                  activeTab === t ? 'bg-gold-500 text-dark-950' : 'text-gray-400 hover:text-white'
                )}
              >
                {t === 'specs' ? 'Specifications' : t === 'reviews' ? `Reviews (${product.reviewCount})` : 'FAQ'}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'specs' && (
              <motion.div key="specs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="card p-6">
                <h3 className="font-bold mb-4">Product Specifications</h3>
                {product.highlights && (
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-gray-400 mb-3">Key Highlights</p>
                    <ul className="space-y-2">
                      {product.highlights.map(h => (
                        <li key={h} className="flex items-start gap-2 text-sm text-gray-300">
                          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {product.specifications && (
                  <div className="divide-y divide-dark-800">
                    {Object.entries(product.specifications).map(([key, val]) => (
                      <div key={key} className="flex py-3">
                        <span className="w-40 flex-shrink-0 text-sm text-gray-500">{key}</span>
                        <span className="text-sm text-gray-200">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div key="reviews" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                <div className="card p-6 flex items-center gap-6 flex-wrap">
                  <div className="text-center">
                    <p className="text-5xl font-black text-gold-400">{product.rating}</p>
                    <div className="flex items-center gap-0.5 justify-center mt-1">
                      {[1,2,3,4,5].map(s => <Star key={s} className={cn('w-4 h-4', s <= Math.round(product.rating) ? 'text-gold-400 fill-gold-400' : 'text-dark-600')} />)}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{product.reviewCount.toLocaleString()} ratings</p>
                  </div>
                  <div className="flex-1 space-y-1.5 min-w-[200px]">
                    {[5,4,3,2,1].map(r => (
                      <div key={r} className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 w-4">{r}</span>
                        <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                        <div className="flex-1 progress-bar">
                          <div className="progress-fill" style={{ width: `${r === 5 ? 70 : r === 4 ? 20 : r === 3 ? 6 : r === 2 ? 2 : 2}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Sample Reviews */}
                {[
                  { name: 'Rohan K.', rating: 5, comment: 'Excellent product! Exactly as described. Super fast delivery. Highly recommended.', date: '2 days ago' },
                  { name: 'Priya M.', rating: 4, comment: 'Great quality, packaging was premium. Worth the price.', date: '1 week ago' },
                  { name: 'Arun S.', rating: 5, comment: 'Mind-blowing quality! The AI-powered features work seamlessly.', date: '2 weeks ago' },
                ].map((r, i) => (
                  <div key={i} className="card p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400/30 to-gold-600/30 border border-gold-500/20 flex items-center justify-center text-xs font-bold text-gold-400">
                        {r.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{r.name}</p>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3 h-3 text-gold-400 fill-gold-400" />)}
                        </div>
                      </div>
                      <span className="ml-auto text-xs text-gray-500">{r.date}</span>
                    </div>
                    <p className="text-sm text-gray-300">{r.comment}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'faq' && (
              <motion.div key="faq" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                {[
                  { q: 'Is this product genuine?', a: 'Yes! All products on NexCart are 100% genuine and sourced directly from authorized distributors.' },
                  { q: 'What is the return policy?', a: `This product has a ${product.returnDays}-day return policy. Return requests can be raised from your orders dashboard.` },
                  { q: 'Is EMI available?', a: 'Yes! EMI starting from ₹' + emiAmount + '/month is available on select credit cards and Buy Now Pay Later options.' },
                  { q: 'How long will delivery take?', a: `Expected delivery in ${product.deliveryDays} business days. Express delivery options may be available at checkout.` },
                ].map((item, i) => (
                  <details key={i} className="card group">
                    <summary className="p-4 cursor-pointer font-medium text-sm flex items-center justify-between list-none">
                      {item.q}
                      <ChevronDown className="w-4 h-4 text-gray-500 group-open:rotate-180 transition-transform" />
                    </summary>
                    <p className="px-4 pb-4 text-sm text-gray-400">{item.a}</p>
                  </details>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="section-title mb-6">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
