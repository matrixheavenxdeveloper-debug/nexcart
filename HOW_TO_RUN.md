# 🚀 NexCart — How to Run the Full Project

> Step-by-step guide to get the **Frontend + Backend** running locally from scratch.

---

## 📋 Prerequisites

Before starting, make sure you have these installed:

| Tool | Version | Download |
|------|---------|----------|
| **Node.js** | v18+ (LTS) | https://nodejs.org |
| **npm** | v9+ (comes with Node) | — |
| **Git** | Latest | https://git-scm.com |

Check your versions:
```bash
node --version    # should show v18.x.x or higher
npm --version     # should show 9.x.x or higher
```

---

## 📁 Project Structure

```
E-Commerce/
├── frontend/      ← React + Vite app  (runs on port 5173)
└── backend/       ← Express API server (runs on port 5000)
```

---

## ⚡ QUICK START (Run Both at Once)

Open **two separate terminal windows** and run each step below.

---

## 🖥️ STEP 1 — Run the Frontend

### Terminal 1 (Frontend)

```bash
# 1. Go to the frontend folder
cd d:/Websites/E-Commerce/frontend

# 2. Install dependencies (only needed once)
npm install

# 3. Start the development server
npm run dev
```

✅ Frontend will start at: **http://localhost:5173**

You should see:
```
  VITE v8.x.x  ready in 339 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## 🔧 STEP 2 — Run the Backend

### Terminal 2 (Backend)

```bash
# 1. Go to the backend folder
cd d:/Websites/E-Commerce/backend

# 2. Install dependencies (only needed once)
npm install
```

### Set Up Environment Variables

```bash
# 3. Copy the example .env file
copy .env.example .env
```

Now open `backend/.env` and fill in your credentials:

```env
# ─── Required ──────────────────────────────────────────────
PORT=5000
NODE_ENV=development

# ─── Database (Supabase — Free PostgreSQL) ─────────────────
# Sign up free at: https://supabase.com
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres

# ─── JWT Secret (any random string) ───────────────────────
JWT_SECRET=nexcart_super_secret_key_change_this_in_production

# ─── Razorpay (Payment — Test Keys) ───────────────────────
# Sign up free at: https://razorpay.com
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxx

# ─── Cloudinary (Image Upload — Free) ─────────────────────
# Sign up free at: https://cloudinary.com
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# ─── Resend (Email — Free 3000/month) ─────────────────────
# Sign up free at: https://resend.com
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxx

# ─── Gemini AI (Free Tier) ────────────────────────────────
# Get key at: https://aistudio.google.com
GEMINI_API_KEY=your_gemini_api_key
```

> ⚠️ **Note:** The frontend works WITHOUT the backend. Backend is only needed for live payments, real auth, and database features.

### Set Up Database (First Time Only)

```bash
# 4. Generate Prisma client
npx prisma generate

# 5. Push schema to your database
npx prisma db push

# 6. (Optional) Seed some demo data
npx prisma db seed
```

### Start the Backend Server

```bash
# 7. Start backend server
npm run dev
```

✅ Backend will start at: **http://localhost:5000**

You should see:
```
🚀 NexCart Server running on port 5000
✅ Database connected
🔌 Socket.IO ready
```

---

## 🌐 Open in Browser

After both servers are running, open your browser:

| What | URL |
|------|-----|
| 🏠 **Homepage** | http://localhost:5173/ |
| 🛍️ **Products** | http://localhost:5173/products |
| 📦 **My Orders** | http://localhost:5173/orders |
| ❤️ **Wishlist** | http://localhost:5173/wishlist |
| 👤 **Dashboard** | http://localhost:5173/dashboard |
| 🛒 **Checkout** | http://localhost:5173/checkout |
| 🏪 **Seller Panel** | http://localhost:5173/seller |
| 🔧 **Admin Panel** | http://localhost:5173/admin |
| 💊 **API Health** | http://localhost:5000/health |

---

## 🔑 Demo Login (No Backend Required)

The frontend has a **built-in demo mode**. Click **Sign In** in the navbar and use:

```
Email:    any@email.com
Password: any123
```

This logs you in with a demo account instantly — no real backend needed!

---

## 🤖 AI Chatbot

Click the **gold bot button** (bottom-right corner) to open the AI assistant.

It responds to queries like:
- *"Show me deals"*
- *"Top smartphones"*
- *"Track my order"*
- *"What's the return policy?"*

---

## 🛠️ Common Issues & Fixes

### ❌ Port 5173 already in use
```bash
# Kill the process using the port
npx kill-port 5173
npm run dev
```

### ❌ npm install fails
```bash
# Clear npm cache and retry
npm cache clean --force
npm install
```

### ❌ Tailwind styles not loading
```bash
# Make sure you're using Tailwind v3 (not v4)
npm install -D tailwindcss@^3.4.17
npm run dev
```

### ❌ TypeScript errors on startup
```bash
# Check for errors
npx tsc --noEmit

# If errors, reinstall types
npm install --save-dev @types/react @types/react-dom
```

### ❌ Backend "Cannot connect to database"
- Make sure `DATABASE_URL` in `backend/.env` is correct
- Check your Supabase project is active (free tier pauses after 1 week of inactivity)
- Run: `npx prisma db push` again

### ❌ Prisma client not found
```bash
cd backend
npx prisma generate
npm run dev
```

---

## 📦 Installing Missing Packages (if needed)

### Frontend packages:
```bash
cd frontend
npm install react-router-dom framer-motion react-hot-toast react-helmet-async zustand recharts lucide-react clsx tailwind-merge axios socket.io-client
```

### Backend packages:
```bash
cd backend
npm install express @prisma/client prisma bcryptjs jsonwebtoken cors helmet express-rate-limit multer cloudinary razorpay socket.io nodemailer
```

---

## 🔄 Restart Everything (Clean Start)

```bash
# Kill all Node processes (Windows PowerShell)
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force

# Clear Vite cache
cd frontend
Remove-Item -Recurse -Force "node_modules/.vite" -ErrorAction SilentlyContinue

# Restart frontend
npm run dev
```

---

## 📊 Production Build (Optional)

```bash
# Build frontend for production
cd frontend
npm run build
# Output goes to: frontend/dist/

# Preview production build locally
npm run preview
```

---

## 🆓 Free Services Setup Guide

All services used have generous free tiers:

### 1. Supabase (Database)
1. Go to https://supabase.com → Create account
2. New Project → Choose region → Set password
3. Settings → Database → Copy **Connection String**
4. Paste into `backend/.env` as `DATABASE_URL`

### 2. Cloudinary (Image Storage)
1. Go to https://cloudinary.com → Create account
2. Dashboard → Copy Cloud Name, API Key, API Secret
3. Paste into `backend/.env`

### 3. Razorpay (Payments)
1. Go to https://razorpay.com → Create account
2. Dashboard → API Keys → Generate Test Keys
3. Paste into `backend/.env` as `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
4. Also add `RAZORPAY_KEY_ID` to `frontend/.env` as `VITE_RAZORPAY_KEY`

### 4. Resend (Emails)
1. Go to https://resend.com → Create account
2. API Keys → Create Key
3. Paste into `backend/.env` as `RESEND_API_KEY`

---

## ✅ Checklist for First Run

- [ ] Node.js v18+ installed
- [ ] `cd frontend && npm install` done
- [ ] `cd backend && npm install` done
- [ ] `backend/.env` file created from `.env.example`
- [ ] Frontend started: `npm run dev` in `frontend/`
- [ ] Opened http://localhost:5173 in browser
- [ ] Clicked the **gold AI chat button** — it should open
- [ ] Clicked **Sign In** — demo login works

That's it! 🎉 The frontend runs completely standalone without any backend.

---

*Built with ❤️ — React 19 + Vite 8 + TypeScript + Tailwind CSS v3 + Express + Prisma*
