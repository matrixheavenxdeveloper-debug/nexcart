import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Heart, Wallet, Tag, Bell, Settings, MapPin, Eye, Star, TrendingUp, Gift, LogOut, Shield } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useWishlistStore } from '../store/wishlistStore';
import { formatPrice, formatDate, getInitials } from '../lib/utils';


const MOCK_ORDERS = [
  { id: 'ORD001', orderNumber: 'NC-2025-001', productName: 'Apple MacBook Pro 16" M3 Pro', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200', price: 199900, status: 'delivered', date: '2025-05-08' },
  { id: 'ORD002', orderNumber: 'NC-2025-002', productName: 'Sony WH-1000XM5 Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200', price: 24990, status: 'shipped', date: '2025-05-10' },
  { id: 'ORD003', orderNumber: 'NC-2025-003', productName: 'Nike Air Jordan 1 Retro', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200', price: 11495, status: 'processing', date: '2025-05-12' },
];

const STATUS_COLORS: Record<string, string> = {
  delivered: 'badge-green',
  shipped: 'badge-blue',
  processing: 'badge-gold',
  pending: 'bg-gray-500/20 text-gray-400 border border-gray-500/30',
  cancelled: 'badge-red',
};

const NAV_ITEMS = [
  { icon: Package, label: 'My Orders', id: 'orders' },
  { icon: Heart, label: 'Wishlist', id: 'wishlist' },
  { icon: Wallet, label: 'Wallet', id: 'wallet' },
  { icon: Tag, label: 'Coupons', id: 'coupons' },
  { icon: Bell, label: 'Notifications', id: 'notifications' },
  { icon: MapPin, label: 'Addresses', id: 'addresses' },
  { icon: Eye, label: 'Recently Viewed', id: 'recent' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

export default function DashboardPage() {
  const { user, logout } = useAuthStore();
  const { items: wishlist } = useWishlistStore();
  const navigate = useNavigate();

  if (!user) {
    navigate('/');
    return null;
  }

  return (
    <>
      <Helmet><title>My Dashboard — NexCart</title></Helmet>
      <div className="max-w-screen-2xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="space-y-4">
            {/* Profile card */}
            <div className="card p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-dark-950 text-2xl font-black mx-auto mb-3 shadow-glow-gold">
                {user.avatar ? <img src={user.avatar} className="w-full h-full rounded-full object-cover" alt={user.name} /> : getInitials(user.name)}
              </div>
              <p className="font-bold text-lg">{user.name}</p>
              <p className="text-sm text-gray-400">{user.email}</p>
              <div className="flex items-center justify-center gap-2 mt-3 bg-gold-500/10 border border-gold-500/20 rounded-xl px-3 py-2">
                <Star className="w-4 h-4 text-gold-400" />
                <span className="text-sm font-semibold text-gold-400">{user.loyaltyPoints} Loyalty Points</span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                <div className="bg-dark-800 rounded-xl p-2">
                  <p className="text-lg font-black text-white">3</p>
                  <p className="text-[10px] text-gray-500">Orders</p>
                </div>
                <div className="bg-dark-800 rounded-xl p-2">
                  <p className="text-lg font-black text-white">{wishlist.length}</p>
                  <p className="text-[10px] text-gray-500">Wishlist</p>
                </div>
                <div className="bg-dark-800 rounded-xl p-2">
                  <p className="text-lg font-black text-white">₹0</p>
                  <p className="text-[10px] text-gray-500">Wallet</p>
                </div>
              </div>
            </div>

            {/* Nav */}
            <div className="card p-2">
              {NAV_ITEMS.map(({ icon: Icon, label, id }) => (
                <button key={id} className="sidebar-link w-full text-left">
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
              <div className="border-t border-dark-800 mt-1 pt-1">
                <button onClick={() => { logout(); navigate('/'); }} className="sidebar-link w-full text-left text-red-400 hover:text-red-300">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Package, label: 'Total Orders', value: '3', color: 'text-blue-400', bg: 'bg-blue-500/10' },
                { icon: TrendingUp, label: 'Total Spent', value: '₹2.3L', color: 'text-gold-400', bg: 'bg-gold-500/10' },
                { icon: Gift, label: 'Loyalty Points', value: user.loyaltyPoints.toString(), color: 'text-violet-400', bg: 'bg-violet-500/10' },
                { icon: Shield, label: 'Protection', value: 'Active', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
              ].map(({ icon: Icon, label, value, color, bg }) => (
                <motion.div key={label} whileHover={{ y: -2 }} className="stat-card">
                  <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <p className="text-xs text-gray-500">{label}</p>
                  <p className={`text-xl font-black ${color}`}>{value}</p>
                </motion.div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="card">
              <div className="flex items-center justify-between p-5 border-b border-dark-800">
                <h3 className="font-bold flex items-center gap-2"><Package className="w-5 h-5 text-gold-400" /> Recent Orders</h3>
                <Link to="/orders" className="text-xs text-gold-400 hover:text-gold-300">View All →</Link>
              </div>
              <div className="divide-y divide-dark-800">
                {MOCK_ORDERS.map(order => (
                  <div key={order.id} className="flex items-center gap-4 p-4 hover:bg-dark-800/50 transition-colors">
                    <img src={order.image} alt={order.productName} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{order.productName}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{order.orderNumber} • {formatDate(order.date)}</p>
                      <p className="text-xs font-semibold text-gold-400 mt-0.5">{formatPrice(order.price)}</p>
                    </div>
                    <span className={`badge ${STATUS_COLORS[order.status]} capitalize flex-shrink-0`}>{order.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Wishlist preview */}
            {wishlist.length > 0 && (
              <div className="card">
                <div className="flex items-center justify-between p-5 border-b border-dark-800">
                  <h3 className="font-bold flex items-center gap-2"><Heart className="w-5 h-5 text-red-400" /> Wishlist</h3>
                  <Link to="/wishlist" className="text-xs text-gold-400 hover:text-gold-300">View All →</Link>
                </div>
                <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {wishlist.slice(0, 4).map(product => (
                    <Link key={product.id} to={`/product/${product.slug}`} className="group">
                      <div className="rounded-xl overflow-hidden aspect-square bg-dark-800 mb-2">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <p className="text-xs font-medium line-clamp-1 group-hover:text-gold-400 transition-colors">{product.name}</p>
                      <p className="text-xs text-gold-400 font-bold">{formatPrice(product.price)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Coupons */}
            <div className="card p-5">
              <h3 className="font-bold mb-4 flex items-center gap-2"><Tag className="w-5 h-5 text-gold-400" /> Available Coupons</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { code: 'WELCOME20', desc: '20% off your first order', expiry: '31 May 2025', val: '20% OFF' },
                  { code: 'NEXSHIP', desc: 'Free delivery on any order', expiry: '30 Jun 2025', val: 'FREE SHIP' },
                ].map(c => (
                  <div key={c.code} className="border border-dashed border-gold-500/30 rounded-xl p-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gold-500/5 rounded-bl-full" />
                    <p className="text-lg font-black text-gold-400">{c.val}</p>
                    <p className="text-sm font-bold text-white">{c.code}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{c.desc}</p>
                    <p className="text-[10px] text-gray-600 mt-1">Expires: {c.expiry}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
