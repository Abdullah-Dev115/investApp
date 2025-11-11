import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { useOppertunitiesStore } from './opportunitiesStore';
import { usePortfolioStore } from './portfolioStore';
import { useWalletStore } from './walletStore';

type User = {
  id?: string;
  email?: string;
  username: string;
  firstName: string;
  lastName: string;
  fullName: string;
  createdAt: string | null;
  password: string;
  name: string;
  userType?: 'individual' | 'company';
};

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  register: (
    email: string,
    username: string,
    password: string,
    firstName: string,
    lastName: string,
  ) => Promise<boolean>;

  login: (
    username: string,
    password: string,
    userType: 'individual' | 'company',
  ) => Promise<boolean>;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setUser: (user: User) => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    set => ({
      user: {
        email: '',
        username: '',
        firstName: '',
        lastName: '',
        password: '',
        name: '',
        userType: 'individual',
        fullName: '',
        createdAt: null,
      },
      token: null,
      isLoading: false,
      isAuthenticated: false,

      register: async (
        email: string,
        username: string,
        password: string,
        firstName: string,
        lastName: string,
      ) => {
        set({ isLoading: true });

        try {
          const response = await fetch(
            `${process.env.EXPO_PUBLIC_ACCOUNT_MICROSERVICE_URL}/v1/user`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                email: email,
                username: username,
                password: password,
                firstName: firstName,
                lastName: lastName,
              }),
            },
          );

          if (response.ok) {
            set({
              isLoading: false,
            });
            console.log('Register successful');
            return true;
          } else {
            set({
              isLoading: false,
            });
            console.log('Register failed');
            return false;
          }
        } catch (error) {
          console.log('Register Error: ', error);
          set({
            isLoading: false,
          });
          console.log('Register error');
          return false;
        }
      },

      login: async (
        username: string,
        password: string,
        userType: 'individual' | 'company',
      ) => {
        set({ isLoading: true });

        try {
          const response = await fetch(
            `${process.env.EXPO_PUBLIC_ACCOUNT_MICROSERVICE_URL}/v1/login`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                username: username,
                password: password,
              }),
            },
          );

          const data = await response.json();

          if (response.ok) {
            set({
              user: data.user,
              token: data.token,
              isAuthenticated: true,
              isLoading: false,
            });

            return true;
          } else {
            set({
              user: null,
              token: null,
              isAuthenticated: false,
              isLoading: false,
            });
            console.log('Login failed');
            return false;
          }
        } catch (error) {
          console.log('Login Error: ', error);
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
          console.log('Login error');
          return false;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });

        useOppertunitiesStore.getState().clearAllData();
        useWalletStore.getState().clearAllData();
        usePortfolioStore.getState().clearAllData();

        router.replace('/(auth)/sign-in');
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setUser: (user: User) => {
        set({ user });
      },

      clearError: () => {},
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
