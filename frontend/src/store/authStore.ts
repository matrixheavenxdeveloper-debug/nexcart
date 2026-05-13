import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  authModalOpen: boolean;
  authModalTab: 'login' | 'register';
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      authModalOpen: false,
      authModalTab: 'login',
      login: (user, token) => set({ user, token, isAuthenticated: true, authModalOpen: false }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
      updateUser: (userData) => set(state => ({
        user: state.user ? { ...state.user, ...userData } : null,
      })),
      openAuthModal: (tab = 'login') => set({ authModalOpen: true, authModalTab: tab }),
      closeAuthModal: () => set({ authModalOpen: false }),
    }),
    { name: 'nexcart-auth', partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }) }
  )
);
