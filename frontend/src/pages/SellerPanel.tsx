import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, DollarSign, TrendingUp, Star, Plus, Eye, Edit, Trash2, Store, ShoppingBag, Tag } from 'lucide-react';
import { MOCK_PRODUCTS } from '../lib/data';
import { formatPrice } from '../lib/utils';

const SALES_DATA = [
  { day: 'Mon', sales: 12400 }, { day: 'Tue', sales: 18200 }, { day: 'Wed', sales: 14800 },
  { day: 'Thu', sales: 22100 }, { day: 'Fri', sales: 28400 }, { day: 'Sat', sales: 35200 }, { day: 'Sun', sales: 29800 },
];

const TABS = ['Dashboard', 'My Products', 'Orders', 'Analytics', 'Coupons', 'Settings'];

export default function SellerPanel() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showAddProduct, setShowAddProduct] = useState(false);

  const myProducts = MOCK_PRODUCTS.slice(0, 5);
  const weekRevenue = SALES_DATA.reduce((s, d) => s + d.sales, 0);

  return (
    <>
      <Helmet><title>Seller Dashboard — NexCart</title></Helmet>
      <div className="max-w-screen-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-glow-gold">
              <Store className="w-6 h-6 text-dark-950" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold">Seller Dashboard</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-2 h-2 bg-emerald-400 rounded-full" />
                <span className="text-xs text-emerald-400 font-medium">Verified Seller</span>
                <span className="text-xs text-gray-500">• Store: DemoTech Store</span>
              </div>
            </div>
          </div>
          <button onClick={() => setShowAddProduct(true)} className="btn-primary gap-2">
            <Plus className="w-4 h-4" /> Add Product
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-dark-900 border border-dark-800 rounded-xl p-1 mb-6 overflow-x-auto no-scrollbar">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${activeTab === tab ? 'bg-gold-500 text-dark-950' : 'text-gray-400 hover:text-white'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Dashboard' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'This Week Revenue', value: formatPrice(weekRevenue), icon: DollarSign, color: 'text-gold-400', bg: 'bg-gold-500/10', change: '+22%' },
                { label: 'Total Orders', value: '284', icon: ShoppingBag, color: 'text-blue-400', bg: 'bg-blue-500/10', change: '+14%' },
                { label: 'Active Products', value: myProducts.length.toString(), icon: Package, color: 'text-violet-400', bg: 'bg-violet-500/10', change: '+2' },
                { label: 'Store Rating', value: '4.8 ★', icon: Star, color: 'text-emerald-400', bg: 'bg-emerald-500/10', change: 'Excellent' },
              ].map(({ label, value, icon: Icon, color, bg, change }) => (
                <motion.div key={label} whileHover={{ y: -2 }} className="stat-card">
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <span className="text-xs text-emerald-400 font-semibold">{change}</span>
                  </div>
                  <p className={`text-xl font-black mt-2 ${color}`}>{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Sales chart */}
            <div className="card p-5">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-gold-400" /> Weekly Sales
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={SALES_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `₹${v / 1000}K`} />
                  <Tooltip
                    contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }}
                    formatter={(v: any) => [formatPrice(v), 'Sales']}
                  />
                  <Bar dataKey="sales" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Quick actions */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { icon: Package, label: 'Manage Products', desc: `${myProducts.length} active listings`, tab: 'My Products' },
                { icon: ShoppingBag, label: 'Pending Orders', desc: '12 orders need attention', tab: 'Orders' },
                { icon: Tag, label: 'Create Coupon', desc: 'Boost your sales', tab: 'Coupons' },
                { icon: TrendingUp, label: 'View Analytics', desc: 'Detailed insights', tab: 'Analytics' },
              ].map(({ icon: Icon, label, desc, tab }) => (
                <button key={label} onClick={() => setActiveTab(tab)}
                  className="card p-4 text-left group hover:border-gold-500/30 transition-all">
                  <Icon className="w-5 h-5 text-gold-400 mb-2" />
                  <p className="text-sm font-semibold group-hover:text-gold-400 transition-colors">{label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'My Products' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="font-bold text-lg">My Products ({myProducts.length})</h2>
              <div className="flex gap-2">
                <input placeholder="Search products..." className="input py-2 text-sm w-48" />
                <button onClick={() => setShowAddProduct(true)} className="btn-primary text-sm py-2 px-4 gap-2"><Plus className="w-4 h-4" /> Add</button>
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-dark-800 border-b border-dark-700">
                    <tr>
                      {['Product', 'Price', 'Stock', 'Sales', 'Rating', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-800">
                    {myProducts.map(p => (
                      <tr key={p.id} className="hover:bg-dark-800/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={p.images[0]} alt={p.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium line-clamp-1 max-w-[180px]">{p.name}</p>
                              <p className="text-xs text-gray-500">{p.category.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-gold-400">{formatPrice(p.price)}</td>
                        <td className="px-4 py-3 text-sm">
                          <span className={p.stock <= 5 ? 'text-red-400' : p.stock <= 20 ? 'text-orange-400' : 'text-gray-300'}>{p.stock}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-300">{p.sold}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                            <span className="text-sm">{p.rating}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`badge ${p.isActive ? 'badge-green' : 'badge-red'}`}>{p.isActive ? 'Active' : 'Inactive'}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 flex items-center justify-center"><Eye className="w-3.5 h-3.5" /></button>
                            <button className="w-7 h-7 rounded-lg bg-gold-500/10 text-gold-400 hover:bg-gold-500/20 flex items-center justify-center"><Edit className="w-3.5 h-3.5" /></button>
                            <button className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {(activeTab === 'Orders' || activeTab === 'Analytics' || activeTab === 'Coupons' || activeTab === 'Settings') && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-dark-800 flex items-center justify-center mx-auto mb-4">
              <Store className="w-8 h-8 text-gold-400" />
            </div>
            <p className="text-xl font-bold text-gray-400">{activeTab}</p>
            <p className="text-sm text-gray-600 mt-2">Connect to backend API to enable full {activeTab.toLowerCase()} features</p>
          </div>
        )}

        {/* Add Product Modal */}
        {showAddProduct && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowAddProduct(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-dark-900 border border-dark-700 rounded-2xl p-6 w-full max-w-lg" onClick={e => e.stopPropagation()}>
              <h2 className="font-bold text-xl mb-4 flex items-center gap-2"><Plus className="w-5 h-5 text-gold-400" /> Add New Product</h2>
              <div className="space-y-3">
                {[
                  { label: 'Product Name', placeholder: 'Enter product name' },
                  { label: 'Price (₹)', placeholder: 'e.g. 1999' },
                  { label: 'Stock Quantity', placeholder: 'e.g. 100' },
                  { label: 'SKU', placeholder: 'Unique product code' },
                ].map(({ label, placeholder }) => (
                  <div key={label}>
                    <label className="text-xs text-gray-400 mb-1 block">{label}</label>
                    <input placeholder={placeholder} className="input" />
                  </div>
                ))}
                <div>
                  <label className="text-xs text-gray-400 mb-1 block">Description</label>
                  <textarea placeholder="Product description..." className="input resize-none h-20" />
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setShowAddProduct(false)} className="btn-secondary flex-1 py-2.5 justify-center">Cancel</button>
                  <button onClick={() => setShowAddProduct(false)} className="btn-primary flex-1 py-2.5 justify-center">Add Product</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </>
  );
}
