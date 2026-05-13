import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import AuthModal from './components/auth/AuthModal';
import AIChatbot from './components/ai/AIChatbot';

import HomePage from './pages/Home';
import ProductsPage from './pages/Products';
import ProductDetailPage from './pages/ProductDetail';
import CheckoutPage from './pages/Checkout';
import DashboardPage from './pages/Dashboard';
import AdminPage from './pages/AdminPanel';
import SellerPanel from './pages/SellerPanel';
import WishlistPage from './pages/Wishlist';
import OrdersPage from './pages/Orders';

import { useUIStore } from './store/uiStore';

function PageWrap({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <p className="text-9xl font-black gradient-text mb-2">404</p>
      <p className="text-2xl font-bold mb-2 text-white">Page Not Found</p>
      <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
      <a href="/" className="btn-primary px-8 py-3 text-base">← Go Home</a>
    </div>
  );
}

function AppLayout() {
  const location = useLocation();
  const { pathname } = location;
  const hideFooter = ['/admin', '/seller', '/checkout'].some(p => pathname.startsWith(p));

  return (
    <>
      <ScrollReset />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={pathname}>
          <Route path="/" element={<PageWrap><HomePage /></PageWrap>} />
          <Route path="/products" element={<PageWrap><ProductsPage /></PageWrap>} />
          <Route path="/product/:slug" element={<PageWrap><ProductDetailPage /></PageWrap>} />
          <Route path="/checkout" element={<PageWrap><CheckoutPage /></PageWrap>} />
          <Route path="/dashboard" element={<PageWrap><DashboardPage /></PageWrap>} />
          <Route path="/orders" element={<PageWrap><OrdersPage /></PageWrap>} />
          <Route path="/wishlist" element={<PageWrap><WishlistPage /></PageWrap>} />
          <Route path="/admin" element={<PageWrap><AdminPage /></PageWrap>} />
          <Route path="/seller" element={<PageWrap><SellerPanel /></PageWrap>} />
          <Route path="/deals" element={<PageWrap><ProductsPage /></PageWrap>} />
          <Route path="/sellers" element={<PageWrap><ProductsPage /></PageWrap>} />
          <Route path="*" element={<PageWrap><NotFound /></PageWrap>} />
        </Routes>
      </AnimatePresence>
      {!hideFooter && <Footer />}
      <CartDrawer />
      <AuthModal />
      <AIChatbot />
    </>
  );
}

export default function App() {
  const { theme } = useUIStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppLayout />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#0f172a',
              color: '#f8fafc',
              border: '1px solid #1e293b',
              borderRadius: '12px',
              fontSize: '14px',
              padding: '12px 16px',
            },
            success: { iconTheme: { primary: '#f59e0b', secondary: '#020617' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
      </BrowserRouter>
    </HelmetProvider>
  );
}
