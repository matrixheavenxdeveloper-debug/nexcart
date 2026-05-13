import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, CheckCircle, Truck, Clock, RotateCcw, Download, ChevronRight, Star } from 'lucide-react';
import { formatPrice, formatDate } from '../lib/utils';

const MOCK_ORDERS = [
  {
    id: 'ORD001', orderNumber: 'NC-2025-00841', status: 'delivered', date: '2025-05-08',
    product: 'Apple MacBook Pro 16" M3 Pro', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200',
    price: 199900, qty: 1, deliveredDate: '2025-05-10',
  },
  {
    id: 'ORD002', orderNumber: 'NC-2025-00934', status: 'shipped', date: '2025-05-10',
    product: 'Sony WH-1000XM5 Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
    price: 24990, qty: 1, deliveredDate: '2025-05-14',
  },
  {
    id: 'ORD003', orderNumber: 'NC-2025-01021', status: 'processing', date: '2025-05-12',
    product: 'Nike Air Jordan 1 Retro High OG', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200',
    price: 11495, qty: 2, deliveredDate: '2025-05-16',
  },
];

const STATUS_CONFIG: Record<string, { color: string; icon: React.ElementType; label: string; step: number }> = {
  pending: { color: 'text-gray-400', icon: Clock, label: 'Order Placed', step: 1 },
  processing: { color: 'text-gold-400', icon: Package, label: 'Processing', step: 2 },
  shipped: { color: 'text-blue-400', icon: Truck, label: 'Shipped', step: 3 },
  delivered: { color: 'text-emerald-400', icon: CheckCircle, label: 'Delivered', step: 4 },
  cancelled: { color: 'text-red-400', icon: RotateCcw, label: 'Cancelled', step: 0 },
};

export default function OrdersPage() {
  const [params] = useSearchParams();
  const success = params.get('success');

  return (
    <>
      <Helmet><title>My Orders — NexCart</title></Helmet>
      <div className="max-w-screen-lg mx-auto px-4 py-8">
        {/* Success banner */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 mb-6"
          >
            <CheckCircle className="w-8 h-8 text-emerald-400 flex-shrink-0" />
            <div>
              <p className="font-bold text-emerald-400">Order Placed Successfully! 🎉</p>
              <p className="text-sm text-gray-400">Your order has been confirmed. You'll receive updates via email.</p>
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-display font-bold flex items-center gap-2">
            <Package className="w-6 h-6 text-gold-400" /> My Orders
          </h1>
          <div className="flex gap-2">
            <select className="input py-2 text-sm w-36">
              <option>All Orders</option>
              <option>Delivered</option>
              <option>Shipped</option>
              <option>Processing</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {MOCK_ORDERS.map((order, i) => {
            const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
            const StatusIcon = status.icon;
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card overflow-hidden"
              >
                {/* Order header */}
                <div className="flex items-center justify-between p-4 border-b border-dark-800 bg-dark-900/50 flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-dark-800`}>
                      <StatusIcon className={`w-4 h-4 ${status.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{order.orderNumber}</p>
                      <p className="text-xs text-gray-500">Placed on {formatDate(order.date)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`badge capitalize font-semibold ${
                      order.status === 'delivered' ? 'badge-green' :
                      order.status === 'shipped' ? 'badge-blue' :
                      order.status === 'processing' ? 'badge-gold' : 'badge-red'
                    }`}>
                      {status.label}
                    </span>
                    <span className="text-sm font-bold text-gold-400">{formatPrice(order.price)}</span>
                  </div>
                </div>

                {/* Order item */}
                <div className="flex items-center gap-4 p-4">
                  <img src={order.image} alt={order.product} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{order.product}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Qty: {order.qty} • {formatPrice(order.price / order.qty)} each</p>
                    {order.status === 'delivered' && (
                      <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Delivered on {formatDate(order.deliveredDate)}
                      </p>
                    )}
                    {order.status === 'shipped' && (
                      <p className="text-xs text-blue-400 mt-1 flex items-center gap-1">
                        <Truck className="w-3 h-3" /> Expected by {formatDate(order.deliveredDate)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Tracking stepper */}
                {order.status !== 'cancelled' && (
                  <div className="px-4 pb-4">
                    <div className="flex items-center gap-0">
                      {['Order Placed', 'Confirmed', 'Shipped', 'Delivered'].map((step, idx) => (
                        <div key={step} className="flex items-center flex-1">
                          <div className={`flex flex-col items-center gap-1 ${idx + 1 <= status.step ? 'text-gold-400' : 'text-gray-600'}`}>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${idx + 1 <= status.step ? 'bg-gold-500 border-gold-500 text-dark-950' : 'border-dark-600'}`}>
                              {idx + 1 <= status.step ? '✓' : idx + 1}
                            </div>
                            <span className="text-[10px] whitespace-nowrap hidden sm:block">{step}</span>
                          </div>
                          {idx < 3 && <div className={`flex-1 h-0.5 mx-1 transition-all ${idx + 1 < status.step ? 'bg-gold-500' : 'bg-dark-700'}`} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-2 px-4 pb-4 flex-wrap">
                  {order.status === 'delivered' && (
                    <>
                      <button className="btn-primary py-2 px-4 text-xs gap-1.5">
                        <Star className="w-3.5 h-3.5" /> Write Review
                      </button>
                      <button className="btn-secondary py-2 px-4 text-xs gap-1.5">
                        <RotateCcw className="w-3.5 h-3.5" /> Return Item
                      </button>
                      <button className="btn-secondary py-2 px-4 text-xs gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Invoice
                      </button>
                    </>
                  )}
                  {order.status === 'shipped' && (
                    <button className="btn-primary py-2 px-4 text-xs gap-1.5">
                      <Truck className="w-3.5 h-3.5" /> Track Order
                    </button>
                  )}
                  {order.status === 'processing' && (
                    <button className="btn-secondary py-2 px-4 text-xs text-red-400 border-red-500/30 hover:bg-red-500/10">
                      Cancel Order
                    </button>
                  )}
                  <button className="btn-ghost text-xs gap-1 ml-auto">
                    View Details <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {MOCK_ORDERS.length === 0 && (
          <div className="text-center py-24">
            <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-xl font-semibold text-gray-400">No orders yet</p>
            <p className="text-sm text-gray-600 mt-1 mb-6">Start shopping to see your orders here</p>
            <Link to="/products" className="btn-primary">Shop Now</Link>
          </div>
        )}
      </div>
    </>
  );
}
