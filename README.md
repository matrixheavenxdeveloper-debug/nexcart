# ⚡ NexCart — AI-Powered Multi-Vendor E-Commerce Platform

> India's Premium Full-Stack E-Commerce Platform · React + Vite · Node.js · PostgreSQL

---

## 🚀 Quick Start

```bash
# 1. Start Frontend (http://localhost:5173)
cd frontend
npm install
npm run dev

# 2. Start Backend (http://localhost:5000)
cd backend
npm install
cp .env.example .env   # Fill in your keys
npm run db:generate
npm run db:push
npm run dev
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + Vite 8 + TypeScript |
| **Styling** | Tailwind CSS v3 + Framer Motion |
| **State** | Zustand + React Query |
| **Backend** | Node.js + Express |
| **Database** | PostgreSQL (Supabase FREE 500MB) |
| **ORM** | Prisma |
| **Payments** | Razorpay (2% commission — lowest) |
| **Storage** | Cloudinary (FREE 25GB) |
| **Email** | Resend (FREE 3000/month) |
| **AI** | Google Gemini (FREE tier) |
| **Real-time** | Socket.IO |
| **Auth** | JWT + bcrypt |

---

## 📁 Project Structure

```
E-Commerce/
├── frontend/               # React + Vite app
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/     # Navbar, Footer
│   │   │   ├── cart/       # CartDrawer
│   │   │   ├── products/   # ProductCard
│   │   │   ├── home/       # HeroSection, FlashSale, Categories, etc.
│   │   │   ├── auth/       # AuthModal
│   │   │   └── ai/         # AIChatbot
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Products.tsx
│   │   │   ├── ProductDetail.tsx
│   │   │   ├── Checkout.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Orders.tsx
│   │   │   ├── Wishlist.tsx
│   │   │   ├── AdminPanel.tsx
│   │   │   └── SellerPanel.tsx
│   │   ├── store/          # Zustand stores
│   │   ├── lib/            # Utils + Mock Data
│   │   └── types/          # TypeScript types
│   └── tailwind.config.js
│
└── backend/                # Express API
    ├── src/
    │   ├── server.js       # Main server + Socket.IO
    │   ├── routes/         # All API routes
    │   │   ├── auth.js
    │   │   ├── products.js
    │   │   ├── orders.js
    │   │   ├── payments.js
    │   │   ├── reviews.js
    │   │   ├── users.js
    │   │   ├── categories.js
    │   │   ├── upload.js
    │   │   ├── admin.js
    │   │   ├── sellers.js
    │   │   ├── coupons.js
    │   │   └── notifications.js
    │   ├── middleware/
    │   │   ├── auth.js     # JWT protect/admin/seller guards
    │   │   ├── errorHandler.js
    │   │   └── notFound.js
    │   └── lib/
    │       └── prisma.js
    └── prisma/
        └── schema.prisma   # Full DB schema
```

---

## 🌐 All Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, Categories, Flash Sale, Featured |
| `/products` | Products | Filter, Sort, Search |
| `/product/:slug` | Product Detail | Gallery, Specs, Reviews, FAQ |
| `/checkout` | Checkout | 4-step secure checkout |
| `/dashboard` | User Dashboard | Orders, Wishlist, Coupons |
| `/orders` | My Orders | Track, Return, Invoice |
| `/wishlist` | Wishlist | Save & buy later |
| `/admin` | Admin Panel | Users, Products, Analytics |
| `/seller` | Seller Panel | Dashboard, Products, Sales |

---

## 🔌 Backend API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
PUT  /api/auth/profile
PUT  /api/auth/change-password
```

### Products
```
GET    /api/products              # List (filter, search, paginate)
GET    /api/products/:slug        # Single product
POST   /api/products              # Create (seller)
PUT    /api/products/:id          # Update
GET    /api/products/featured/list
GET    /api/products/flash-sale/list
GET    /api/products/search/suggestions
```

### Orders
```
POST   /api/orders                # Place order
GET    /api/orders/my             # My orders
GET    /api/orders/:id            # Order detail
PATCH  /api/orders/:id/cancel     # Cancel order
PATCH  /api/orders/:id/status     # Update status (admin)
```

### Payments
```
POST  /api/payments/create-order  # Razorpay order
POST  /api/payments/verify        # Verify payment
POST  /api/payments/webhook       # Razorpay webhook
```

---

## 🎨 Features Implemented

### ✅ Customer Panel
- [x] Premium homepage with animated hero slider
- [x] AI-powered chatbot assistant
- [x] Product listing with filters, sort, search
- [x] Product detail with gallery, specs, reviews, FAQ
- [x] Cart with quantity update, coupon support
- [x] 4-step checkout with address, payment selection
- [x] User dashboard with orders, wishlist, coupons
- [x] Order tracking with step indicator
- [x] Wishlist management
- [x] Authentication (email + Google OAuth UI)
- [x] Loyalty points system

### ✅ Seller Panel
- [x] Sales dashboard with charts
- [x] Product management table
- [x] Add product modal
- [x] Revenue analytics

### ✅ Admin Panel
- [x] Revenue + category pie charts
- [x] User management (ban, view, delete)
- [x] Product management
- [x] System alerts
- [x] Broadcast notifications

### ✅ Backend
- [x] JWT authentication with refresh
- [x] Rate limiting (200 req/15min)
- [x] Helmet security headers
- [x] CORS configured
- [x] Prisma ORM with full schema
- [x] Razorpay payment integration
- [x] Cloudinary image upload
- [x] Socket.IO real-time events
- [x] Coupon validation system
- [x] Order timeline tracking
- [x] Notification system

---

## ⚙️ Environment Setup

### Frontend — `frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY=rzp_test_YOUR_KEY
VITE_SOCKET_URL=http://localhost:5000
```

### Backend — `backend/.env`
```env
PORT=5000
DATABASE_URL=postgresql://...supabase.co:5432/postgres
JWT_SECRET=your_super_secret_key_here
RAZORPAY_KEY_ID=rzp_test_xxx
RAZORPAY_KEY_SECRET=xxx
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
RESEND_API_KEY=re_xxx
```

---

## 🆓 Free Services Used

| Service | Free Tier | Link |
|---------|----------|------|
| **Supabase** | 500MB PostgreSQL | supabase.com |
| **Cloudinary** | 25GB storage | cloudinary.com |
| **Resend** | 3000 emails/month | resend.com |
| **Google Gemini** | Generous free tier | aistudio.google.com |
| **Vercel** | Frontend hosting | vercel.com |
| **Railway** | Backend hosting | railway.app |

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Railway)
```bash
# Push to GitHub → connect to Railway
# Add environment variables in Railway dashboard
# Railway auto-detects Node.js
```

---

## 📱 Open in Browser

```
🌐 Frontend: http://localhost:5173
🔧 Backend:  http://localhost:5000
💊 Health:   http://localhost:5000/health
```

---

*Built with ❤️ using React, Node.js, Prisma & Tailwind CSS*
