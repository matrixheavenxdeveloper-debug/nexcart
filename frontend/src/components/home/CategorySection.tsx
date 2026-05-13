import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../lib/data';

export default function CategorySection() {
  return (
    <section className="py-12 px-4 max-w-screen-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="section-title">Shop by Category</h2>
          <p className="text-sm text-gray-500 mt-1">Browse our wide selection of categories</p>
        </div>
        <Link to="/products" className="btn-ghost text-gold-400 hover:text-gold-300 text-sm">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Link
              to={`/products?category=${cat.slug}`}
              className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-all group text-center hover:-translate-y-1 block"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {cat.icon}
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">{cat.name}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{cat.productCount?.toLocaleString()}+</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
