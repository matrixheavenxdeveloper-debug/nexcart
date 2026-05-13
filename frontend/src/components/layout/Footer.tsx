import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, ArrowRight, Shield, Truck, RefreshCw, Headphones, Globe, Twitter, Github, MessageCircle, Play } from 'lucide-react';

const TRUST_BADGES = [
  { icon: Shield, label: '100% Secure', sub: 'SSL Encrypted' },
  { icon: Truck, label: 'Free Delivery', sub: 'Orders above ₹499' },
  { icon: RefreshCw, label: 'Easy Returns', sub: '30-day policy' },
  { icon: Headphones, label: '24/7 Support', sub: 'AI + Human' },
];

const FOOTER_LINKS = {
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Press', path: '/press' },
    { label: 'Blog', path: '/blog' },
    { label: 'Affiliate Program', path: '/affiliate' },
  ],
  Support: [
    { label: 'Help Center', path: '/help' },
    { label: 'Track Order', path: '/track' },
    { label: 'Returns', path: '/returns' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Report Issue', path: '/report' },
  ],
  Policies: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
    { label: 'Cookie Policy', path: '/cookies' },
    { label: 'Shipping Policy', path: '/shipping' },
    { label: 'Refund Policy', path: '/refund' },
  ],
};

const SOCIAL_LINKS = [
  { icon: Globe, href: '#', color: 'hover:text-blue-400', label: 'Website' },
  { icon: Twitter, href: '#', color: 'hover:text-sky-400', label: 'Twitter' },
  { icon: MessageCircle, href: '#', color: 'hover:text-pink-400', label: 'Instagram' },
  { icon: Play, href: '#', color: 'hover:text-red-400', label: 'YouTube' },
  { icon: Github, href: '#', color: 'hover:text-gray-300', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-dark-800">
      {/* Trust Badges */}
      <div className="border-b border-dark-800">
        <div className="max-w-screen-2xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRUST_BADGES.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20 group-hover:border-gold-500/50 transition-all flex-shrink-0">
                <Icon className="w-5 h-5 text-gold-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{label}</p>
                <p className="text-xs text-gray-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-screen-2xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-dark-950" strokeWidth={3} />
              </div>
              <span className="text-xl font-display font-black gradient-text">NexCart</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              India's most premium multi-vendor e-commerce platform. Shop from millions of products with AI-powered recommendations and lightning-fast delivery.
            </p>
            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-2 text-white">Get exclusive deals in your inbox</p>
              <div className="flex gap-2">
                <input type="email" placeholder="your@email.com" className="flex-1 input py-2.5 text-sm" />
                <button className="btn-primary py-2.5 px-4"><ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
            {/* Social */}
            <div className="flex gap-2 flex-wrap">
              {SOCIAL_LINKS.map(({ icon: Icon, href, color, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`w-8 h-8 rounded-lg bg-dark-800 border border-dark-700 flex items-center justify-center text-gray-500 ${color} hover:border-current transition-all`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-sm text-gray-400 hover:text-gold-400 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              {[
                { Icon: Mail, text: 'support@nexcart.in' },
                { Icon: Phone, text: '+91 1800-XXX-XXXX' },
                { Icon: MapPin, text: 'Bangalore, Karnataka, India' },
              ].map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-2 text-sm text-gray-400">
                  <Icon className="w-4 h-4 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            {/* App badges */}
            <div className="mt-6 space-y-2">
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Download App</p>
              <div className="flex gap-2">
                <div className="flex-1 border border-dark-700 rounded-lg px-3 py-2 text-center hover:border-gold-500/50 transition-all cursor-pointer">
                  <p className="text-[10px] text-gray-500">Get it on</p>
                  <p className="text-xs font-semibold">Google Play</p>
                </div>
                <div className="flex-1 border border-dark-700 rounded-lg px-3 py-2 text-center hover:border-gold-500/50 transition-all cursor-pointer">
                  <p className="text-[10px] text-gray-500">Download on</p>
                  <p className="text-xs font-semibold">App Store</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-800">
        <div className="max-w-screen-2xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500 text-center md:text-left">
            © 2025 NexCart Technologies Pvt. Ltd. All rights reserved. Made with ❤️ in India 🇮🇳
          </p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {['UPI', 'VISA', 'Mastercard', 'Razorpay', 'PayPal', 'COD'].map(p => (
              <span key={p} className="px-2 py-1 bg-dark-800 border border-dark-700 rounded text-[10px] font-semibold text-gray-400">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
