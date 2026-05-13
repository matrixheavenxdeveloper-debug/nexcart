import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, ProductVariant } from '../types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, color?: string, size?: string, variant?: ProductVariant) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getSubtotal: () => number;
  getItemCount: () => number;
  isInCart: (productId: string) => boolean;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, quantity = 1, color, size, variant) => {
        const existing = get().items.find(
          i => i.product.id === product.id && i.selectedColor === color && i.selectedSize === size
        );
        if (existing) {
          set(state => ({
            items: state.items.map(i =>
              i.id === existing.id ? { ...i, quantity: i.quantity + quantity } : i
            ),
            isOpen: true,
          }));
        } else {
          const item: CartItem = {
            id: `${product.id}-${color}-${size}-${Date.now()}`,
            product,
            quantity,
            selectedColor: color,
            selectedSize: size,
            selectedVariant: variant,
            price: product.isFlashSale && product.flashSalePrice ? product.flashSalePrice : product.price,
          };
          set(state => ({ items: [...state.items, item], isOpen: true }));
        }
      },

      removeItem: (id) => set(state => ({ items: state.items.filter(i => i.id !== id) })),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set(state => ({
          items: state.items.map(i => i.id === id ? { ...i, quantity } : i),
        }));
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getSubtotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      getItemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      isInCart: (productId) => get().items.some(i => i.product.id === productId),
    }),
    { name: 'nexcart-cart' }
  )
);
