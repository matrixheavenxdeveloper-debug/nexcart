import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Package, ShoppingBag, DollarSign, TrendingUp, TrendingDown, AlertTriangle, Ban, CheckCircle, Settings, Bell, BarChart2, Eye, Trash2, Shield } from 'lucide-react';
import { MOCK_PRODUCTS } from '../lib/data';
import { formatPrice } from '../lib/utils';

const REVENUE_DATA = [
  { month: 'Jan', revenue: 4200000, orders: 1240 },
  { month: 'Feb', revenue: 3800000, orders: 1100 },
  { month: 'Mar', revenue: 5100000, orders: 1520 },
  { month: 'Apr', revenue: 4700000, orders: 1380 },
  { month: 'May', revenue: 6200000, orders: 1840 },
];

const CATEGORY_DATA = [
  { name: 'Electronics', value: 42, color: '#3b82f6' },
  { name: 'Fashion', value: 28, color: '#ec4899' },
  { name: 'Home', value: 15, color: '#f59e0b' },
  { name: 'Sports', value: 10, color: '#10b981' },
  { name: 'Others', value: 5, color: '#8b5cf6' },
];

const MOCK_USERS = [
  { id: '1', name: 'Priya Sharma', email: 'priya@email.com', role: 'customer', status: 'active', orders: 12, spent: 48000, joined: '2024-01-15' },
  { id: '2', name: 'Rahul Verma', email: 'rahul@email.com', role: 'seller', status: 'active', orders: 0, spent: 0, joined: '2024-02-10' },
  { id: '3', name: 'Ananya Patel', email: 'ananya@email.com', role: 'customer', status: 'active', orders: 8, spent: 32000, joined: '2024-03-05' },
  { id: '4', name: 'Test Spammer', email: 'spam@spam.com', role: 'customer', status: 'banned', orders: 0, spent: 0, joined: '2024-04-01' },
];

const STAT_CARDS = [
  { label: 'Total Revenue', value: '₹2.4Cr', change: '+18%', up: true, icon: DollarSign, color: 'text-gold-400', bg: 'bg-gold-500/10' },
  { label: 'Total Orders', value: '7,084', change: '+12%', up: true, icon: ShoppingBag, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Total Users', value: '2,14,832', change: '+24%', up: true, icon: Users, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { label: 'Active Sellers', value: '5,241', change: '+8%', up: true, icon: Package, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
];

const TABS = ['Overview', 'Users', 'Products', 'Orders', 'Analytics', 'CMS'];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [userFilter, setUserFilter] = useState('all');

  return (
    <>
      <Helmet><title>Admin Dashboard — NexCart</title></Helmet>
      <div className="max-w-screen-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-display font-bold flex items-center gap-2">
              <Shield className="w-6 h-6 text-gold-400" />
              Admin Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">Full platform control & analytics</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary py-2 px-4 text-sm gap-2"><Bell className="w-4 h-4" /> Broadcast</button>
            <button className="btn-primary py-2 px-4 text-sm gap-2"><Settings className="w-4 h-4" /> Settings</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-dark-900 border border-dark-800 rounded-xl p-1 mb-6 overflow-x-auto no-scrollbar">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${activeTab === tab ? 'bg-gold-500 text-dark-950' : 'text-gray-400 hover:text-white'}`}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Overview' && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {STAT_CARDS.map(({ label, value, change, up, icon: Icon, color, bg }) => (
                <motion.div key={label} whileHover={{ y: -2 }} className="stat-card">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${color}`} />
                    </div>
                    <span className={`badge text-xs font-semibold flex items-center gap-1 ${up ? 'badge-green' : 'badge-red'}`}>
                      {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {change}
                    </span>
                  </div>
                  <p className={`text-2xl font-black mt-2 ${color}`}>{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 card p-5">
                <h3 className="font-bold mb-4 flex items-center gap-2"><BarChart2 className="w-5 h-5 text-gold-400" /> Revenue Overview</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `₹${v/100000}L`} />
                    <Tooltip
                      contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }}
                      labelStyle={{ color: '#f8fafc' }}
                      formatter={(v: any) => [formatPrice(v), 'Revenue']}
                    />
                    <Line type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="card p-5">
                <h3 className="font-bold mb-4">Category Sales</h3>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                      {CATEGORY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }} formatter={(v: any) => [`${v}%`, 'Share']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-2">
                  {CATEGORY_DATA.map(c => (
                    <div key={c.name} className="flex items-center gap-2 text-sm">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                      <span className="text-gray-400 flex-1">{c.name}</span>
                      <span className="font-semibold">{c.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent activity */}
            <div className="card p-5">
              <h3 className="font-bold mb-4">Recent Alerts</h3>
              <div className="space-y-3">
                {[
                  { icon: AlertTriangle, msg: 'Suspicious activity detected for user spam@spam.com', time: '2 min ago', type: 'warn' },
                  { icon: CheckCircle, msg: 'New seller "TechMart" approved and verified', time: '15 min ago', type: 'success' },
                  { icon: Package, msg: '250 new orders received in the last hour', time: '1 hr ago', type: 'info' },
                ].map(({ icon: Icon, msg, time, type }) => (
                  <div key={msg} className={`flex gap-3 p-3 rounded-xl border ${type === 'warn' ? 'bg-orange-500/10 border-orange-500/20' : type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-blue-500/10 border-blue-500/20'}`}>
                    <Icon className={`w-5 h-5 flex-shrink-0 ${type === 'warn' ? 'text-orange-400' : type === 'success' ? 'text-emerald-400' : 'text-blue-400'}`} />
                    <div className="flex-1">
                      <p className="text-sm">{msg}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Users' && (
          <div className="space-y-4">
            <div className="flex gap-2 flex-wrap">
              {['all', 'customer', 'seller', 'banned'].map(f => (
                <button key={f} onClick={() => setUserFilter(f)} className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${userFilter === f ? 'bg-gold-500 text-dark-950' : 'btn-secondary'}`}>{f}</button>
              ))}
              <div className="ml-auto">
                <input placeholder="Search users..." className="input py-2 text-sm w-48" />
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-dark-800 border-b border-dark-700">
                    <tr>
                      {['User', 'Role', 'Orders', 'Spent', 'Joined', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-800">
                    {MOCK_USERS.filter(u => userFilter === 'all' || u.role === userFilter || u.status === userFilter).map(u => (
                      <tr key={u.id} className="hover:bg-dark-800/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400/30 to-gold-600/30 flex items-center justify-center text-xs font-bold text-gold-400">
                              {u.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{u.name}</p>
                              <p className="text-xs text-gray-500">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3"><span className={`badge capitalize ${u.role === 'seller' ? 'badge-blue' : 'badge-gold'}`}>{u.role}</span></td>
                        <td className="px-4 py-3 text-sm text-gray-300">{u.orders}</td>
                        <td className="px-4 py-3 text-sm text-gold-400 font-semibold">{u.spent > 0 ? formatPrice(u.spent) : '—'}</td>
                        <td className="px-4 py-3 text-sm text-gray-400">{u.joined}</td>
                        <td className="px-4 py-3">
                          <span className={`badge capitalize ${u.status === 'active' ? 'badge-green' : 'badge-red'}`}>{u.status}</span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 flex items-center justify-center transition-all" title="View"><Eye className="w-3.5 h-3.5" /></button>
                            <button className="w-7 h-7 rounded-lg bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 flex items-center justify-center transition-all" title="Ban"><Ban className="w-3.5 h-3.5" /></button>
                            <button className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-all" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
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

        {activeTab === 'Products' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <input placeholder="Search products..." className="input py-2 text-sm w-64" />
              <button className="btn-primary text-sm py-2 px-4">+ Add Product</button>
            </div>
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-dark-800 border-b border-dark-700">
                    <tr>
                      {['Product', 'Category', 'Price', 'Stock', 'Sales', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-800">
                    {MOCK_PRODUCTS.map(p => (
                      <tr key={p.id} className="hover:bg-dark-800/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                            <p className="text-sm font-medium line-clamp-1 max-w-[200px]">{p.name}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-400">{p.category.name}</td>
                        <td className="px-4 py-3 text-sm text-gold-400 font-semibold">{formatPrice(p.price)}</td>
                        <td className="px-4 py-3 text-sm"><span className={p.stock <= 5 ? 'text-red-400' : 'text-gray-300'}>{p.stock}</span></td>
                        <td className="px-4 py-3 text-sm text-gray-300">{p.sold}</td>
                        <td className="px-4 py-3"><span className={`badge ${p.isActive ? 'badge-green' : 'badge-red'}`}>{p.isActive ? 'Active' : 'Inactive'}</span></td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <button className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 flex items-center justify-center"><Eye className="w-3.5 h-3.5" /></button>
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

        {(activeTab === 'Orders' || activeTab === 'Analytics' || activeTab === 'CMS') && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-dark-800 flex items-center justify-center mx-auto mb-4">
              <BarChart2 className="w-8 h-8 text-gold-400" />
            </div>
            <p className="text-xl font-bold text-gray-400">{activeTab} Panel</p>
            <p className="text-sm text-gray-600 mt-2">Full {activeTab.toLowerCase()} management — connect to backend API</p>
          </div>
        )}
      </div>
    </>
  );
}
