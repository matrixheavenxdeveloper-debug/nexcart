import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../lib/data';

export default function TestimonialsSection() {
  return (
    <section className="py-16 px-4 max-w-screen-2xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="text-sm text-gray-500 mt-2">Trusted by 2 Crore+ happy shoppers across India</p>
        <div className="flex items-center justify-center gap-1 mt-3">
          {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-gold-400 fill-gold-400" />)}
          <span className="text-sm font-semibold text-white ml-2">4.9/5</span>
          <span className="text-sm text-gray-400 ml-1">from 2M+ reviews</span>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="card p-5 relative group hover:-translate-y-1 transition-transform"
          >
            <Quote className="w-6 h-6 text-gold-500/30 absolute top-4 right-4" />
            <div className="flex items-center gap-1 mb-3">
              {[1,2,3,4,5].map(s => (
                <Star key={s} className={`w-3.5 h-3.5 ${s <= t.rating ? 'text-gold-400 fill-gold-400' : 'text-dark-600'}`} />
              ))}
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-4">"{t.comment}"</p>
            <div className="flex items-center gap-3 mt-auto">
              <img src={t.avatar} alt={t.name} className="w-9 h-9 rounded-full object-cover border-2 border-gold-500/30" />
              <div>
                <p className="text-sm font-semibold flex items-center gap-1">
                  {t.name}
                  {t.verified && <span className="w-3.5 h-3.5 bg-emerald-500 rounded-full flex items-center justify-center text-[8px] text-white font-black">✓</span>}
                </p>
                <p className="text-xs text-gray-500">{t.location}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
