import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/home/HeroSection';
import CategorySection from '../components/home/CategorySection';
import FlashSale from '../components/home/FlashSale';
import FeaturedProducts from '../components/home/FeaturedProducts';
import TestimonialsSection from '../components/home/TestimonialsSection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Store, ArrowRight, Package, Shield } from 'lucide-react';
import { MOCK_PRODUCTS } from '../lib/data';
import ProductCard from '../components/products/ProductCard';

const PROMO_BANNERS = [
  { title: 'Become a Seller', sub: 'Reach crores of customers', icon: Store, gradient: 'from-violet-600 to-purple-600', link: '/seller/register' },
  { title: 'Flash Deals Daily', sub: 'Up to 80% OFF every day', icon: Zap, gradient: 'from-gold-500 to-orange-500', link: '/deals' },
  { title: 'Free Returns', sub: '30-day hassle-free returns', icon: Package, gradient: 'from-emerald-500 to-teal-500', link: '/returns' },
  { title: 'Secure Shopping', sub: '100% buyer protection', icon: Shield, gradient: 'from-blue-500 to-cyan-500', link: '/about' },
];

export default function HomePage() {
  const newArrivals = MOCK_PRODUCTS.slice(0, 8);

  return (
    <>
      <Helmet>
        <title>NexCart — India's Premium Multi-Vendor E-Commerce Platform</title>
        <meta name="description" content="Shop from millions of products across electronics, fashion, home, sports & more. Best prices, free delivery, genuine products on NexCart — India's #1 e-commerce platform." />
        <meta property="og:title" content="NexCart — Shop Smarter" />
        <meta property="og:description" content="AI-powered shopping with best deals, fast delivery & 100% buyer protection." />
        <meta name="keywords" content="online shopping, e-commerce, electronics, fashion, best deals, free delivery" />
      </Helmet>

      <main>
        {/* Hero */}
        <HeroSection />

        {/* Promo banners */}
        <section className="py-8 px-4 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {PROMO_BANNERS.map(({ title, sub, icon: Icon, gradient, link }) => (
              <Link key={title} to={link}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className={`relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br ${gradient} cursor-pointer group`}
                >
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Icon className="w-6 h-6 text-white mb-2 opacity-90" />
                  <p className="font-bold text-white text-sm">{title}</p>
                  <p className="text-white/70 text-xs mt-0.5">{sub}</p>
                  <ArrowRight className="w-3.5 h-3.5 text-white/70 mt-3 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        {/* Categories */}
        <CategorySection />

        {/* Flash Sale */}
        <div className="bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950 py-2">
          <FlashSale />
        </div>

        {/* Featured */}
        <FeaturedProducts />

        {/* Trending / New Arrivals */}
        <section className="py-12 px-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 rounded-full bg-gradient-to-b from-violet-400 to-purple-600" />
              <div>
                <h2 className="section-title">New Arrivals</h2>
                <p className="text-sm text-gray-500 mt-0.5">Just dropped — be the first to shop</p>
              </div>
            </div>
            <Link to="/products?sort=newest" className="btn-ghost text-gold-400 text-sm hover:text-gold-300">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {newArrivals.slice(0, 5).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Mid-page promo banner */}
        <section className="px-4 max-w-screen-2xl mx-auto pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-dark-900 via-violet-950/50 to-dark-900 border border-violet-500/20 p-8 md:p-12 text-center"
          >
            <div className="absolute inset-0 hero-pattern opacity-20" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-4">
                <Store className="w-3.5 h-3.5" />
                Become a Seller on NexCart
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-black text-white mb-3">
                Grow Your Business <span className="gradient-text">With Us</span>
              </h2>
              <p className="text-gray-400 max-w-lg mx-auto mb-6 text-sm md:text-base">
                Join 5 Lakh+ sellers already selling on NexCart. Get AI tools, analytics, and reach 2 Crore+ customers. Zero registration fee, lowest commission (2%).
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/seller/register" className="btn-primary text-base px-8 py-3 rounded-2xl">
                  <Store className="w-5 h-5" />
                  Start Selling Free
                </Link>
                <Link to="/seller/learn" className="btn-secondary text-base px-8 py-3 rounded-2xl border-violet-500/30 text-violet-300 hover:bg-violet-500/10">
                  Learn More
                </Link>
              </div>
              <div className="flex flex-wrap gap-6 justify-center mt-8 text-center">
                {[['₹0', 'Registration'], ['2%', 'Commission'], ['2Cr+', 'Customers'], ['24/7', 'Support']].map(([val, lbl]) => (
                  <div key={lbl}>
                    <p className="text-2xl font-black text-white">{val}</p>
                    <p className="text-xs text-gray-500">{lbl}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Bottom CTA */}
        <section className="px-4 max-w-screen-2xl mx-auto pb-16">
          <div className="text-center">
            <h2 className="text-3xl font-display font-black text-white mb-3">
              Ready to Shop? <span className="gradient-text">Start Now!</span>
            </h2>
            <p className="text-gray-400 mb-6">Discover millions of products with AI-powered search</p>
            <Link to="/products" className="btn-primary text-base px-10 py-4 rounded-2xl">
              <Zap className="w-5 h-5" />
              Explore All Products
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
