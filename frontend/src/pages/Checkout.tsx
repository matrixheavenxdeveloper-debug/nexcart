import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check, MapPin, CreditCard, Package, ChevronRight, Shield, Zap, Loader2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { formatPrice } from '../lib/utils';

const STEPS = ['Cart Review', 'Address', 'Payment', 'Confirm'];

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '🔴', desc: 'PhonePe, GPay, Paytm & more' },
  { id: 'card', label: 'Credit/Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', icon: '🏦', desc: 'All major banks' },
  { id: 'wallet', label: 'Wallet', icon: '👛', desc: 'Paytm, Amazon Pay, etc.' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when delivered' },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getSubtotal, clearCart } = useCartStore();
  const { user, openAuthModal } = useAuthStore();
  const [step, setStep] = useState(0);
  const [payMethod, setPayMethod] = useState('upi');
  const [placing, setPlacing] = useState(false);
  const [upiId, setUpiId] = useState('');
  const [addr, setAddr] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    addressLine1: '',
    city: '',
    state: '',
    pincode: '',
  });

  const subtotal = getSubtotal();
  const delivery = subtotal >= 499 ? 0 : 49;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + delivery + tax;

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-2xl bg-dark-800 flex items-center justify-center mx-auto mb-6">
          <Shield className="w-10 h-10 text-gold-400" />
        </div>
        <h2 className="text-2xl font-bold mb-3">Sign in to Checkout</h2>
        <p className="text-gray-400 mb-6">Please sign in to proceed with your order</p>
        <button onClick={() => openAuthModal('login')} className="btn-primary mx-auto">Sign In</button>
      </div>
    );
  }

  if (items.length === 0) {
    navigate('/products'); return null;
  }

  const handleOrder = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1800));
    clearCart();
    navigate('/orders?success=true');
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center gap-0 mb-10 overflow-x-auto no-scrollbar">
      {STEPS.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className={`flex flex-col items-center gap-1 ${i <= step ? 'text-gold-400' : 'text-gray-600'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${i < step ? 'bg-gold-500 border-gold-500 text-dark-950' : i === step ? 'border-gold-500 text-gold-400' : 'border-dark-700 text-gray-600'}`}>
              {i < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span className="text-[10px] font-medium whitespace-nowrap hidden sm:block">{s}</span>
          </div>
          {i < STEPS.length - 1 && <div className={`w-12 sm:w-20 h-0.5 mx-1 transition-all ${i < step ? 'bg-gold-500' : 'bg-dark-800'}`} />}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <Helmet><title>Checkout — NexCart</title></Helmet>
      <div className="max-w-screen-lg mx-auto px-4 py-8">
        <h1 className="text-2xl font-display font-bold mb-6 text-center">Secure Checkout</h1>
        <StepIndicator />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 0: Cart Review */}
              {step === 0 && (
                <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3">
                  <h2 className="font-bold text-lg flex items-center gap-2"><Package className="w-5 h-5 text-gold-400" /> Order Items ({items.length})</h2>
                  {items.map(item => (
                    <div key={item.id} className="card flex gap-3 p-4">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium line-clamp-2">{item.product.name}</p>
                        {item.selectedColor && <p className="text-xs text-gray-500 mt-0.5">Color: {item.selectedColor}</p>}
                        {item.selectedSize && <p className="text-xs text-gray-500">Size: {item.selectedSize}</p>}
                        <div className="flex items-center justify-between mt-2">
                          <span className="font-bold text-gold-400">{formatPrice(item.price)}</span>
                          <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button onClick={() => setStep(1)} className="btn-primary w-full py-3 mt-4 justify-center">Continue to Address <ChevronRight className="w-4 h-4" /></button>
                </motion.div>
              )}

              {/* Step 1: Address */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="font-bold text-lg flex items-center gap-2 mb-4"><MapPin className="w-5 h-5 text-gold-400" /> Delivery Address</h2>
                  <div className="card p-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">Full Name *</label>
                        <input value={addr.fullName} onChange={e => setAddr(a => ({ ...a, fullName: e.target.value }))} className="input" placeholder="Enter full name" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">Phone Number *</label>
                        <input value={addr.phone} onChange={e => setAddr(a => ({ ...a, phone: e.target.value }))} className="input" placeholder="10-digit phone" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Address Line 1 *</label>
                      <input value={addr.addressLine1} onChange={e => setAddr(a => ({ ...a, addressLine1: e.target.value }))} className="input" placeholder="House/Flat, Street, Area" />
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">City *</label>
                        <input value={addr.city} onChange={e => setAddr(a => ({ ...a, city: e.target.value }))} className="input" placeholder="City" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">State *</label>
                        <select value={addr.state} onChange={e => setAddr(a => ({ ...a, state: e.target.value }))} className="input">
                          <option value="">Select State</option>
                          {['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Rajasthan', 'West Bengal', 'Uttar Pradesh'].map(s => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">Pincode *</label>
                        <input value={addr.pincode} onChange={e => setAddr(a => ({ ...a, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) }))} className="input" placeholder="6-digit pincode" />
                      </div>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setStep(0)} className="btn-secondary py-3 flex-1 justify-center">← Back</button>
                      <button
                        onClick={() => { if (addr.fullName && addr.phone && addr.addressLine1 && addr.city && addr.pincode) setStep(2); }}
                        className="btn-primary py-3 flex-1 justify-center"
                      >
                        Continue to Payment <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="font-bold text-lg flex items-center gap-2 mb-4"><CreditCard className="w-5 h-5 text-gold-400" /> Payment Method</h2>
                  <div className="card p-4 space-y-2 mb-4">
                    {PAYMENT_METHODS.map(pm => (
                      <label key={pm.id} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-all ${payMethod === pm.id ? 'border-gold-500 bg-gold-500/5' : 'border-dark-700 hover:border-dark-600'}`}>
                        <input type="radio" name="payment" value={pm.id} checked={payMethod === pm.id} onChange={() => setPayMethod(pm.id)} className="accent-gold-500" />
                        <span className="text-xl">{pm.icon}</span>
                        <div>
                          <p className="text-sm font-semibold">{pm.label}</p>
                          <p className="text-xs text-gray-500">{pm.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  {payMethod === 'upi' && (
                    <div className="card p-4 mb-4">
                      <label className="text-xs text-gray-400 mb-2 block">Enter UPI ID</label>
                      <input value={upiId} onChange={e => setUpiId(e.target.value)} placeholder="yourname@paytm / @okaxis" className="input" />
                    </div>
                  )}
                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="btn-secondary py-3 flex-1 justify-center">← Back</button>
                    <button onClick={() => setStep(3)} className="btn-primary py-3 flex-1 justify-center">Review Order <ChevronRight className="w-4 h-4" /></button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Confirm */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="font-bold text-lg mb-4">Review & Place Order</h2>
                  <div className="space-y-4">
                    <div className="card p-4">
                      <p className="text-xs text-gray-500 mb-2 font-semibold uppercase">Delivery Address</p>
                      <p className="text-sm font-semibold">{addr.fullName}</p>
                      <p className="text-sm text-gray-400">{addr.addressLine1}, {addr.city}, {addr.state} - {addr.pincode}</p>
                      <p className="text-sm text-gray-400">{addr.phone}</p>
                    </div>
                    <div className="card p-4">
                      <p className="text-xs text-gray-500 mb-2 font-semibold uppercase">Payment</p>
                      <p className="text-sm">{PAYMENT_METHODS.find(p => p.id === payMethod)?.icon} {PAYMENT_METHODS.find(p => p.id === payMethod)?.label}</p>
                      {upiId && <p className="text-xs text-gray-400">{upiId}</p>}
                    </div>
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
                      <Shield className="w-4 h-4 flex-shrink-0" />
                      Your payment info is 256-bit SSL encrypted and secure
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setStep(2)} className="btn-secondary py-3 flex-1 justify-center">← Back</button>
                      <button onClick={handleOrder} disabled={placing} className="btn-primary py-3 flex-1 justify-center text-base">
                        {placing ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</> : <><Zap className="w-5 h-5" /> Place Order • {formatPrice(total)}</>}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="card p-5 h-fit sticky top-24">
            <h3 className="font-bold mb-4">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-400"><span>Items ({items.length})</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between text-gray-400"><span>Delivery</span><span className={delivery === 0 ? 'text-emerald-400' : ''}>{delivery === 0 ? 'FREE' : formatPrice(delivery)}</span></div>
              <div className="flex justify-between text-gray-400"><span>Tax (5%)</span><span>{formatPrice(tax)}</span></div>
              <div className="border-t border-dark-700 pt-2 flex justify-between font-bold text-base">
                <span>Total</span><span className="text-gold-400">{formatPrice(total)}</span>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-xs text-gray-500">
              <div className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-gold-500" /> Secure & Encrypted</div>
              <div className="flex items-center gap-1.5"><Package className="w-3.5 h-3.5 text-gold-500" /> Free {items[0]?.product.returnDays || 7}-day returns</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
