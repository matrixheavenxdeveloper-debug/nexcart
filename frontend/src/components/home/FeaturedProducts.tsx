import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';
import ProductCard from '../products/ProductCard';
import { MOCK_PRODUCTS } from '../../lib/data';

export default function FeaturedProducts() {
  const featured = MOCK_PRODUCTS.filter(p => p.isFeatured).slice(0, 8);

  return (
    <section className="py-12 px-4 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-gold-400 to-gold-600" />
          <div>
            <h2 className="section-title">Featured Products</h2>
            <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              Curated top picks for you
            </p>
          </div>
        </div>
        <Link to="/products?featured=true" className="btn-outline py-2 px-4 text-sm">
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {featured.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.08 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
