import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid3x3, List, Search, X, Star, Filter } from 'lucide-react';
import ProductCard from '../components/products/ProductCard';
import { MOCK_PRODUCTS, CATEGORIES, BRANDS, SORT_OPTIONS } from '../lib/data';
import { cn } from '../lib/utils';
import type { ProductFilter } from '../types';

const PRICE_RANGES = [
  { label: 'Under ₹500', min: 0, max: 500 },
  { label: '₹500 - ₹2,000', min: 500, max: 2000 },
  { label: '₹2,000 - ₹10,000', min: 2000, max: 10000 },
  { label: '₹10,000 - ₹50,000', min: 10000, max: 50000 },
  { label: 'Above ₹50,000', min: 50000, max: Infinity },
];

export default function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filterOpen, setFilterOpen] = useState(false);
  const [filter, setFilter] = useState<ProductFilter>({
    category: params.get('category') || undefined,
    search: params.get('search') || undefined,
    sortBy: 'popular',
    minPrice: 0,
    maxPrice: Infinity,
  });
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{ label: string; min: number; max: number } | null>(null);
  const [minRating, setMinRating] = useState(0);

  const filtered = useMemo(() => {
    let products = [...MOCK_PRODUCTS];
    if (filter.category) products = products.filter(p => p.category.slug === filter.category);
    if (filter.search) {
      const q = filter.search.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.tags.some(t => t.includes(q)));
    }
    if (selectedBrands.length) products = products.filter(p => selectedBrands.includes(p.brand));
    if (priceRange) products = products.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
    if (minRating) products = products.filter(p => p.rating >= minRating);

    switch (filter.sortBy) {
      case 'price_asc': products.sort((a, b) => a.price - b.price); break;
      case 'price_desc': products.sort((a, b) => b.price - a.price); break;
      case 'rating': products.sort((a, b) => b.rating - a.rating); break;
      case 'newest': products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
      case 'discount': products.sort((a, b) => b.discount - a.discount); break;
      default: products.sort((a, b) => b.sold - a.sold);
    }
    return products;
  }, [filter, selectedBrands, priceRange, minRating]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setPriceRange(null);
    setMinRating(0);
    setFilter(f => ({ ...f, category: undefined, search: undefined }));
    setParams({});
  };

  const hasFilters = selectedBrands.length > 0 || priceRange || minRating > 0 || filter.category || filter.search;

  return (
    <>
      <Helmet>
        <title>Products — NexCart | Shop Online India</title>
        <meta name="description" content="Browse millions of products across all categories with best prices and free delivery." />
      </Helmet>

      <div className="max-w-screen-2xl mx-auto px-4 py-6">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-display font-bold text-white">
              {filter.category ? CATEGORIES.find(c => c.slug === filter.category)?.name || 'Products' : filter.search ? `Results for "${filter.search}"` : 'All Products'}
            </h1>
            <p className="text-sm text-gray-500 mt-1">{filtered.length} products found</p>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button onClick={() => setFilterOpen(!filterOpen)} className="btn-secondary gap-2 text-sm py-2 flex-1 sm:flex-none">
              <Filter className="w-4 h-4" />
              Filters
              {hasFilters && <span className="w-2 h-2 bg-gold-500 rounded-full" />}
            </button>
            <select
              value={filter.sortBy || 'popular'}
              onChange={e => setFilter(f => ({ ...f, sortBy: e.target.value as ProductFilter['sortBy'] }))}
              className="input py-2 text-sm flex-1 sm:w-44"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <div className="flex gap-1 border border-dark-700 rounded-xl p-1">
              <button onClick={() => setView('grid')} className={cn('p-1.5 rounded-lg transition-all', view === 'grid' ? 'bg-gold-500 text-dark-950' : 'text-gray-500 hover:text-white')}>
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button onClick={() => setView('list')} className={cn('p-1.5 rounded-lg transition-all', view === 'list' ? 'bg-gold-500 text-dark-950' : 'text-gray-500 hover:text-white')}>
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters */}
          <AnimatePresence>
            {(filterOpen || window.innerWidth >= 1024) && (
              <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-64 flex-shrink-0 hidden lg:block"
              >
                <div className="card p-4 sticky top-24 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm">Filters</h3>
                    {hasFilters && (
                      <button onClick={clearFilters} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                        <X className="w-3 h-3" /> Clear All
                      </button>
                    )}
                  </div>

                  {/* Category */}
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Category</p>
                    <div className="space-y-1">
                      {CATEGORIES.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setFilter(f => ({ ...f, category: f.category === cat.slug ? undefined : cat.slug }))}
                          className={cn('w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all text-left',
                            filter.category === cat.slug ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20' : 'text-gray-400 hover:text-white hover:bg-dark-800'
                          )}
                        >
                          <span>{cat.icon}</span> {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Price Range</p>
                    <div className="space-y-1">
                      {PRICE_RANGES.map(range => (
                        <button
                          key={range.label}
                          onClick={() => setPriceRange(priceRange?.label === range.label ? null : range)}
                          className={cn('w-full text-left px-3 py-2 rounded-lg text-sm transition-all',
                            priceRange?.min === range.min ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20' : 'text-gray-400 hover:text-white hover:bg-dark-800'
                          )}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brand */}
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Brands</p>
                    <div className="space-y-1">
                      {BRANDS.map(brand => (
                        <label key={brand} className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-dark-800 cursor-pointer transition-all">
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => toggleBrand(brand)}
                            className="accent-gold-400 w-4 h-4"
                          />
                          <span className="text-sm text-gray-400 hover:text-white">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Min Rating</p>
                    <div className="space-y-1">
                      {[4, 3, 2, 1].map(r => (
                        <button
                          key={r}
                          onClick={() => setMinRating(minRating === r ? 0 : r)}
                          className={cn('w-full flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition-all',
                            minRating === r ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20' : 'text-gray-400 hover:text-white hover:bg-dark-800'
                          )}
                        >
                          {Array.from({ length: r }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />)}
                          {Array.from({ length: 5 - r }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-dark-600" />)}
                          <span className="ml-1">& up</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <Search className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-xl font-semibold text-gray-400">No products found</p>
                <p className="text-sm text-gray-600 mt-1">Try adjusting your filters</p>
                <button onClick={clearFilters} className="btn-primary mt-4">Clear Filters</button>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map((product, i) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.4) }}>
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((product, i) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.04, 0.3) }}>
                    <ProductCard product={product} view="list" />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
