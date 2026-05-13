import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, Heart, Bell, User, Sun, Moon, Menu, X,
  ChevronDown, Mic, Camera, Zap, Store, LayoutDashboard, LogOut,
  Package, Settings, Sparkles
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store/uiStore';
import { CATEGORIES } from '../../lib/data';
import { cn, getInitials } from '../../lib/utils';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Deals', path: '/deals', badge: 'HOT' },
  { label: 'Sellers', path: '/sellers' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  const cartCount = useCartStore(s => s.getItemCount());
  const wishlistCount = useWishlistStore(s => s.items.length);
  const { user, isAuthenticated, logout, openAuthModal } = useAuthStore();
  const { theme, toggleTheme, openSearch, mobileNavOpen, toggleMobileNav, closeMobileNav } = useUIStore();
  const openCart = useCartStore(s => s.openCart);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { closeMobileNav(); }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'glass-nav shadow-2xl' : 'bg-transparent'
        )}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Top strip */}
        <div className="bg-gradient-to-r from-gold-600 to-gold-500 py-1.5 text-center text-dark-950 text-xs font-semibold hidden md:block">
          <span>🎉 Free Delivery on orders above ₹499 | Use code: </span>
          <span className="font-black">WELCOME20</span>
          <span> for 20% OFF your first order!</span>
        </div>

        <div className="max-w-screen-2xl mx-auto px-4">
          <div className="flex items-center gap-4 h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-glow-gold group-hover:shadow-glow-gold-lg transition-all">
                <Zap className="w-5 h-5 text-dark-950" strokeWidth={3} />
              </div>
              <span className="text-xl font-display font-black gradient-text hidden sm:block">NexCart</span>
            </Link>

            {/* Categories mega menu trigger */}
            <div ref={megaMenuRef} className="relative hidden lg:block">
              <button
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-all text-sm font-medium"
              >
                <Menu className="w-4 h-4" />
                Categories
                <ChevronDown className={cn('w-4 h-4 transition-transform', megaMenuOpen && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {megaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={() => setMegaMenuOpen(true)}
                    onMouseLeave={() => setMegaMenuOpen(false)}
                    className="absolute top-full left-0 mt-2 w-[600px] card-glass p-4 grid grid-cols-4 gap-2 shadow-2xl"
                  >
                    {CATEGORIES.map(cat => (
                      <Link
                        key={cat.id}
                        to={`/products?category=${cat.slug}`}
                        className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/10 transition-all group text-center"
                        onClick={() => setMegaMenuOpen(false)}
                      >
                        <span className="text-2xl">{cat.icon}</span>
                        <span className="text-xs text-gray-300 group-hover:text-white font-medium">{cat.name}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:flex relative group">
              <div className="flex w-full items-center bg-dark-800/60 border border-dark-700 group-focus-within:border-gold-500/50 group-focus-within:bg-dark-800 rounded-xl transition-all overflow-hidden">
                <Search className="w-4 h-4 text-gray-500 ml-4 flex-shrink-0" />
                <input
                  ref={searchRef}
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search products, brands, categories..."
                  className="flex-1 bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-gray-500 outline-none"
                />
                <div className="flex items-center gap-1 pr-2">
                  <button type="button" className="p-1.5 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-all">
                    <Mic className="w-4 h-4" />
                  </button>
                  <button type="button" className="p-1.5 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-all">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>

            {/* Nav links */}
            <nav className="hidden xl:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'relative px-3 py-2 text-sm font-medium rounded-lg transition-all',
                    location.pathname === link.path
                      ? 'text-gold-400 bg-gold-500/10'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  )}
                >
                  {link.label}
                  {link.badge && (
                    <span className="absolute -top-1 -right-1 px-1 py-0.5 text-[9px] font-black bg-red-500 text-white rounded-full leading-none">
                      {link.badge}
                    </span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1 ml-auto lg:ml-0">
              {/* Theme toggle */}
              <button onClick={toggleTheme} className="btn-ghost p-2 rounded-xl" aria-label="Toggle theme">
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Mobile search */}
              <button onClick={openSearch} className="btn-ghost p-2 rounded-xl md:hidden" aria-label="Search">
                <Search className="w-4 h-4" />
              </button>

              {/* Wishlist */}
              <Link to="/wishlist" className="relative btn-ghost p-2 rounded-xl" aria-label="Wishlist">
                <Heart className="w-4 h-4" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Notifications */}
              <button onClick={() => setNotifOpen(!notifOpen)} className="relative btn-ghost p-2 rounded-xl hidden sm:flex" aria-label="Notifications">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-gold-500 rounded-full border-2 border-dark-950" />
              </button>

              {/* Cart */}
              <button onClick={openCart} className="relative btn-ghost p-2 rounded-xl" aria-label="Cart">
                <ShoppingCart className="w-4 h-4" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold-500 text-dark-950 text-[10px] font-black rounded-full flex items-center justify-center"
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </button>

              {/* Profile */}
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-white/5 transition-all"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-950 text-xs font-black">
                      {user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" /> : getInitials(user.name)}
                    </div>
                    <ChevronDown className="w-3 h-3 text-gray-400 hidden sm:block" />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-2 w-56 card-glass shadow-2xl py-2"
                      >
                        <div className="px-4 py-3 border-b border-white/10">
                          <p className="font-semibold text-sm">{user.name}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Sparkles className="w-3 h-3 text-gold-400" />
                            <span className="text-xs text-gold-400">{user.loyaltyPoints} Points</span>
                          </div>
                        </div>
                        {[
                          { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
                          { icon: Package, label: 'My Orders', path: '/orders' },
                          { icon: Heart, label: 'Wishlist', path: '/wishlist' },
                          ...(user.role === 'seller' ? [{ icon: Store, label: 'Seller Panel', path: '/seller' }] : []),
                          ...(user.role === 'admin' ? [{ icon: Settings, label: 'Admin Panel', path: '/admin' }] : []),
                          { icon: Settings, label: 'Settings', path: '/settings' },
                        ].map(item => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all"
                          >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                          </Link>
                        ))}
                        <div className="border-t border-white/10 mt-1 pt-1">
                          <button
                            onClick={() => { logout(); setProfileOpen(false); }}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => openAuthModal('login')}
                  className="btn-primary px-4 py-2 text-xs hidden sm:flex"
                >
                  <User className="w-3.5 h-3.5" />
                  Sign In
                </button>
              )}

              {/* Mobile hamburger */}
              <button onClick={toggleMobileNav} className="btn-ghost p-2 rounded-xl lg:hidden ml-1" aria-label="Menu">
                {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={closeMobileNav}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-72 bg-dark-900 border-r border-dark-800 flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-dark-800">
                <Link to="/" className="flex items-center gap-2" onClick={closeMobileNav}>
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-dark-950" strokeWidth={3} />
                  </div>
                  <span className="font-display font-black gradient-text text-lg">NexCart</span>
                </Link>
                <button onClick={closeMobileNav} className="btn-ghost p-2 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-1">
                {NAV_LINKS.map(link => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={closeMobileNav}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                      location.pathname === link.path
                        ? 'text-gold-400 bg-gold-500/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    )}
                  >
                    {link.label}
                    {link.badge && <span className="ml-auto px-1.5 py-0.5 text-[9px] font-black bg-red-500 text-white rounded">{link.badge}</span>}
                  </Link>
                ))}
                <div className="pt-4">
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider px-4 mb-2">Categories</p>
                  {CATEGORIES.map(cat => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${cat.slug}`}
                      onClick={closeMobileNav}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                    >
                      <span>{cat.icon}</span>
                      {cat.name}
                      <span className="ml-auto text-xs text-gray-600">{cat.productCount}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="p-4 border-t border-dark-800">
                {!isAuthenticated ? (
                  <div className="flex gap-2">
                    <button onClick={() => { openAuthModal('login'); closeMobileNav(); }} className="btn-primary flex-1 py-2.5">Sign In</button>
                    <button onClick={() => { openAuthModal('register'); closeMobileNav(); }} className="btn-secondary flex-1 py-2.5">Register</button>
                  </div>
                ) : (
                  <button onClick={() => { logout(); closeMobileNav(); }} className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-medium px-4 py-2 w-full">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-16 md:h-[68px]" />
    </>
  );
}
