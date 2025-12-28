import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { storageService } from '../utils/storage';

// Este es un mock de una API de autenticación
const fakeApi = {
  register: (email, password) => {
    const newUser = { id: Date.now(), email, profile: { tastes: [], budget: 'medium', availableDays: 3 } };
    const users = storageService.get('users') || [];
    users.push({ ...newUser, password }); // En una app real, la contraseña se hashearía
    storageService.set('users', users);
    return { user: newUser, token: `fake-token-${newUser.id}` };
  },
  login: (email, password) => {
    const users = storageService.get('users') || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return { user: userWithoutPassword, token: `fake-token-${user.id}` };
    }
    throw new Error('Invalid credentials');
  },
};

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      register: (email, password) => {
        try {
          const { user, token } = fakeApi.register(email, password);
          set({ user, token, isAuthenticated: true });
          return user;
        } catch (error) {
          console.error(error);
          throw error;
        }
      },

      login: (email, password) => {
        try {
          const { user, token } = fakeApi.login(email, password);
          set({ user, token, isAuthenticated: true });
          return user;
        } catch (error) {
          console.error(error);
          throw error;
        }
      },

      logout: () => set({ user: null, token: null, isAuthenticated: false }),

      updateUserProfile: (profile) => set((state) => ({
        user: state.user ? { ...state.user, profile: { ...state.user.profile, ...profile } } : null
      })),
    }),
    {
      name: 'auth-storage', // Nombre de la clave en localStorage
      getStorage: () => ({
        getItem: (name) => storageService.get(name),
        setItem: (name, value) => storageService.set(name, value),
        removeItem: (name) => storageService.remove(name),
      }),
    }
  )
);
