import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock } from 'lucide-react';
import ProductCard from '../products/ProductCard';
import { MOCK_PRODUCTS } from '../../lib/data';
import { getCountdown } from '../../lib/utils';

const FLASH_END = new Date(Date.now() + 7 * 3600000 + 23 * 60000).toISOString();

export default function FlashSale() {
  const [countdown, setCountdown] = useState(getCountdown(FLASH_END));

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown(FLASH_END)), 1000);
    return () => clearInterval(timer);
  }, []);

  const flashProducts = MOCK_PRODUCTS.filter(p => p.isFlashSale);

  return (
    <section className="py-12 px-4 max-w-screen-2xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-orange-500 flex items-center justify-center shadow-glow-gold">
            <Zap className="w-5 h-5 text-dark-950" fill="currentColor" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-black text-white">⚡ Flash Sale</h2>
            <p className="text-xs text-gray-500">Limited time offers — grab them before they're gone!</p>
          </div>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gold-400" />
          <span className="text-xs text-gray-400">Ends in:</span>
          <div className="flex items-center gap-1">
            {[
              { val: countdown.hours, label: 'HRS' },
              { val: countdown.minutes, label: 'MIN' },
              { val: countdown.seconds, label: 'SEC' },
            ].map(({ val, label }, i) => (
              <div key={label} className="flex items-center gap-1">
                <div className="min-w-[40px] h-10 rounded-lg bg-dark-800 border border-dark-700 flex flex-col items-center justify-center">
                  <motion.span
                    key={val}
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-sm font-black text-gold-400 tabular-nums"
                  >
                    {String(val).padStart(2, '0')}
                  </motion.span>
                  <span className="text-[8px] text-gray-600 font-bold">{label}</span>
                </div>
                {i < 2 && <span className="text-gold-500 font-black text-base">:</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {flashProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
        {/* View All Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: flashProducts.length * 0.1 }}
          className="card flex items-center justify-center p-6 cursor-pointer group hover:border-gold-500/30 transition-all"
        >
          <div className="text-center">
            <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto mb-3 group-hover:bg-gold-500/20 transition-all">
              <Zap className="w-6 h-6 text-gold-400" />
            </div>
            <p className="text-sm font-semibold text-gold-400 group-hover:text-gold-300">View All Flash Sales</p>
            <p className="text-xs text-gray-500 mt-1">100+ deals</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
