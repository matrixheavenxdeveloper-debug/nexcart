// ─── User & Auth ─────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'customer' | 'seller' | 'admin';
  isVerified: boolean;
  loyaltyPoints: number;
  walletBalance: number;
  createdAt: string;
  addresses?: Address[];
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

// ─── Product ──────────────────────────────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: number;
  originalPrice: number;
  discount: number;
  images: string[];
  videos?: string[];
  category: Category;
  categoryId: string;
  subcategory?: string;
  brand: string;
  sku: string;
  stock: number;
  sold: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  variants?: ProductVariant[];
  specifications?: Record<string, string>;
  highlights?: string[];
  seller: Seller;
  sellerId: string;
  isActive: boolean;
  isFeatured: boolean;
  isFlashSale: boolean;
  flashSalePrice?: number;
  flashSaleEnds?: string;
  deliveryDays: number;
  freeDelivery: boolean;
  returnDays: number;
  warranty?: string;
  weight?: number;
  dimensions?: { l: number; w: number; h: number };
  colors?: string[];
  sizes?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  price?: number;
  stock?: number;
  image?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  description?: string;
  parentId?: string;
  children?: Category[];
  productCount?: number;
  color?: string;
  gradient?: string;
}

// ─── Cart ─────────────────────────────────────────────────────────────────────
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  selectedVariant?: ProductVariant;
  price: number;
  savedForLater?: boolean;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  couponCode?: string;
  couponDiscount?: number;
  itemCount: number;
}

// ─── Order ────────────────────────────────────────────────────────────────────
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned' | 'refunded';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type PaymentMethod = 'razorpay' | 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod';

export interface Order {
  id: string;
  orderNumber: string;
  user: User;
  userId: string;
  items: OrderItem[];
  address: Address;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  couponCode?: string;
  couponDiscount?: number;
  trackingNumber?: string;
  estimatedDelivery?: string;
  deliveredAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimeline[];
}

export interface OrderItem {
  id: string;
  product: Product;
  productId: string;
  quantity: number;
  price: number;
  selectedColor?: string;
  selectedSize?: string;
  variant?: ProductVariant;
}

export interface OrderTimeline {
  status: OrderStatus;
  message: string;
  timestamp: string;
  location?: string;
}

// ─── Review ───────────────────────────────────────────────────────────────────
export interface Review {
  id: string;
  user: User;
  product: Product;
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
  helpful: number;
  isVerified: boolean;
  sellerReply?: string;
  createdAt: string;
}

// ─── Seller ───────────────────────────────────────────────────────────────────
export interface Seller {
  id: string;
  user: User;
  storeName: string;
  storeSlug: string;
  storeLogo?: string;
  storeBanner?: string;
  description?: string;
  rating: number;
  totalSales: number;
  totalProducts: number;
  isVerified: boolean;
  gstNumber?: string;
  bankDetails?: BankDetails;
  commissionRate: number;
  createdAt: string;
}

export interface BankDetails {
  accountHolder: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
}

// ─── Coupon ───────────────────────────────────────────────────────────────────
export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed' | 'freeDelivery';
  value: number;
  minOrder?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}

// ─── Notification ─────────────────────────────────────────────────────────────
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'offer' | 'system' | 'chat' | 'review';
  isRead: boolean;
  link?: string;
  image?: string;
  createdAt: string;
}

// ─── Analytics ────────────────────────────────────────────────────────────────
export interface AnalyticsData {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
  revenueGrowth: number;
  ordersGrowth: number;
  usersGrowth: number;
  revenueChart: ChartData[];
  ordersChart: ChartData[];
  topProducts: TopProduct[];
  topCategories: TopCategory[];
  recentOrders: Order[];
  conversionRate: number;
  avgOrderValue: number;
}

export interface ChartData {
  label: string;
  value: number;
  date?: string;
}

export interface TopProduct {
  product: Product;
  sales: number;
  revenue: number;
}

export interface TopCategory {
  category: Category;
  sales: number;
  percentage: number;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// ─── Filter & Search ──────────────────────────────────────────────────────────
export interface ProductFilter {
  category?: string;
  subcategory?: string;
  brand?: string[];
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  colors?: string[];
  sizes?: string[];
  inStock?: boolean;
  freeDelivery?: boolean;
  discount?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'newest' | 'popular' | 'discount';
  search?: string;
  page?: number;
  limit?: number;
}

// ─── UI State ─────────────────────────────────────────────────────────────────
export interface UIState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  cartOpen: boolean;
  searchOpen: boolean;
  authModalOpen: boolean;
  authModalTab: 'login' | 'register';
  quickViewProduct: Product | null;
  chatbotOpen: boolean;
  notificationsOpen: boolean;
  compareProducts: Product[];
  recentlyViewed: Product[];
}

// ─── Chat ─────────────────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isLoading?: boolean;
}

// ─── Flash Sale ───────────────────────────────────────────────────────────────
export interface FlashSale {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  products: Product[];
  bannerImage?: string;
}
