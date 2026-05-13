import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types';

interface UIStore {
  theme: 'light' | 'dark';
  searchOpen: boolean;
  chatbotOpen: boolean;
  notificationsOpen: boolean;
  quickViewProduct: Product | null;
  compareProducts: Product[];
  recentlyViewed: Product[];
  mobileNavOpen: boolean;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleChatbot: () => void;
  toggleNotifications: () => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  addToRecentlyViewed: (product: Product) => void;
  toggleMobileNav: () => void;
  closeMobileNav: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      searchOpen: false,
      chatbotOpen: false,
      notificationsOpen: false,
      quickViewProduct: null,
      compareProducts: [],
      recentlyViewed: [],
      mobileNavOpen: false,

      toggleTheme: () => {
        const next = get().theme === 'dark' ? 'light' : 'dark';
        set({ theme: next });
        document.documentElement.classList.toggle('dark', next === 'dark');
      },
      setTheme: (theme) => {
        set({ theme });
        document.documentElement.classList.toggle('dark', theme === 'dark');
      },
      openSearch: () => set({ searchOpen: true }),
      closeSearch: () => set({ searchOpen: false }),
      toggleChatbot: () => set(state => ({ chatbotOpen: !state.chatbotOpen })),
      toggleNotifications: () => set(state => ({ notificationsOpen: !state.notificationsOpen })),
      setQuickViewProduct: (product) => set({ quickViewProduct: product }),
      addToCompare: (product) => {
        const current = get().compareProducts;
        if (current.length < 4 && !current.find(p => p.id === product.id)) {
          set({ compareProducts: [...current, product] });
        }
      },
      removeFromCompare: (productId) =>
        set(state => ({ compareProducts: state.compareProducts.filter(p => p.id !== productId) })),
      clearCompare: () => set({ compareProducts: [] }),
      addToRecentlyViewed: (product) => {
        const current = get().recentlyViewed.filter(p => p.id !== product.id);
        set({ recentlyViewed: [product, ...current].slice(0, 20) });
      },
      toggleMobileNav: () => set(state => ({ mobileNavOpen: !state.mobileNavOpen })),
      closeMobileNav: () => set({ mobileNavOpen: false }),
    }),
    {
      name: 'nexcart-ui',
      partialize: (state) => ({ theme: state.theme, recentlyViewed: state.recentlyViewed }),
    }
  )
);
