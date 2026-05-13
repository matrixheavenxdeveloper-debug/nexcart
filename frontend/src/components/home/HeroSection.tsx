import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Zap, ShoppingBag, Star, TrendingUp } from 'lucide-react';
import { BANNERS } from '../../lib/data';

const STATS = [
  { label: 'Products', value: '50L+', icon: ShoppingBag },
  { label: 'Happy Customers', value: '2Cr+', icon: Star },
  { label: 'Trusted Sellers', value: '5L+', icon: TrendingUp },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent(c => (c + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };
  const prev = () => { setDirection(-1); setCurrent(c => (c - 1 + BANNERS.length) % BANNERS.length); };
  const next = () => { setDirection(1); setCurrent(c => (c + 1) % BANNERS.length); };

  const banner = BANNERS[current];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: 'calc(100vh - 68px)' }}>
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={`absolute inset-0 bg-gradient-to-br ${banner.gradient}`}
        >
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} opacity-90`} />
          </div>

          {/* Grid pattern overlay */}
          <div className="absolute inset-0 hero-pattern opacity-30" />

          {/* Radial glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl opacity-20"
            style={{ background: `radial-gradient(circle, ${banner.accent}, transparent 70%)` }}
          />

          {/* Content */}
          <div className="relative z-10 max-w-screen-2xl mx-auto px-4 h-full flex items-center">
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-16">
              {/* Text */}
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-6">
                    <Zap className="w-3.5 h-3.5 text-gold-400" />
                    <span className="text-xs font-semibold text-gold-300">New Arrival 2025</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-black text-white leading-none mb-4">
                    {banner.title.split(' ').map((word, i) => (
                      <span key={i} className={i % 2 === 1 ? 'gradient-text' : ''}>{word}{' '}</span>
                    ))}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
                    {banner.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to={banner.link} className="btn-primary text-base px-8 py-3.5 rounded-2xl">
                      <ShoppingBag className="w-5 h-5" />
                      {banner.cta}
                    </Link>
                    <Link to="/deals" className="btn-secondary text-base px-8 py-3.5 rounded-2xl border-white/20 text-white hover:bg-white/10">
                      <Zap className="w-5 h-5" />
                      Flash Deals
                    </Link>
                  </div>

                  {/* Stats row */}
                  <div className="flex flex-wrap gap-6 mt-10">
                    {STATS.map(({ label, value, icon: Icon }) => (
                      <div key={label} className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-gold-400" />
                        </div>
                        <div>
                          <p className="text-lg font-black text-white">{value}</p>
                          <p className="text-xs text-gray-400">{label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Product showcase */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6, ease: 'easeOut' }}
                className="hidden lg:flex items-center justify-center relative"
              >
                {/* Floating rings */}
                <div className="absolute w-80 h-80 rounded-full border border-white/5 animate-spin-slow" />
                <div className="absolute w-64 h-64 rounded-full border border-white/10 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '12s' }} />

                {/* Product image */}
                <div className="relative float-anim">
                  <div
                    className="w-72 h-72 rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                    style={{ boxShadow: `0 30px 80px ${banner.accent}40` }}
                  >
                    <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
                  </div>

                  {/* Floating badge top */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="absolute -top-4 -left-8 bg-dark-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                        <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">4.9/5 Rating</p>
                        <p className="text-[10px] text-gray-400">10K+ Reviews</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating badge bottom */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute -bottom-4 -right-8 bg-dark-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <Zap className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Flash Sale</p>
                        <p className="text-[10px] text-emerald-400">Upto 70% OFF</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {BANNERS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`transition-all duration-300 rounded-full ${i === current ? 'w-8 h-2 bg-gold-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'}`}
          />
        ))}
      </div>
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-900/60 border border-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-dark-800 transition-all">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-dark-900/60 border border-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-dark-800 transition-all">
        <ChevronRight className="w-5 h-5" />
      </button>
    </section>
  );
}
