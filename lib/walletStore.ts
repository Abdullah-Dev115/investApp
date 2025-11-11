import { create } from 'zustand';
import { useAuthStore } from './authStore';

type WalletTransaction = {
  transactionType: 'TopUp' | 'Investment' | 'Cashout';
  transactionId: string;
  transactionDate: string;
  transactionStatus: string;
  transactionAmount: number;
  transactionFee: number;
};

interface WalletState {
  walletBalance: number;
  walletTransactions: WalletTransaction[];
  isLoadingWalletBalance: boolean;
  isLoadingWalletTransactions: boolean;
  isLoadingTopup: boolean;
  isLoadingInvestToProject: boolean;
  walletTransactionsError: string | null;
  walletBalanceError: string | null;
  topupError: string | null;
  investError: string | null;

  setWalletBalance: (walletBalance: number) => void;
  setWalletTransactions: (walletTransactions: WalletTransaction[]) => void;

  getWalletBalance: () => void;
  getAllTransactions: () => void;

  topupWallet: (numberOfUnits: string) => Promise<boolean | undefined>;

  investToProject: (
    numberOfUnits: number,
    projectId: string,
  ) => Promise<boolean | undefined>;

  clearAllData: () => void;
}

export const useWalletStore = create<WalletState>(set => ({
  walletBalance: 0,
  walletTransactions: [],
  isLoadingWalletBalance: false,
  isLoadingWalletTransactions: false,
  isLoadingTopup: false,
  isLoadingInvestToProject: false,
  walletTransactionsError: null,
  walletBalanceError: null,
  topupError: null,
  investError: null,

  setWalletBalance: (walletBalance: number) => set({ walletBalance }),
  setWalletTransactions: (walletTransactions: WalletTransaction[]) =>
    set({ walletTransactions }),

  getWalletBalance: async () => {
    const { token } = useAuthStore.getState();

    if (token && token !== null) {
      set({
        isLoadingWalletBalance: true,
        walletBalanceError: null,
      });
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_PAYMENT_MICROSERVICE_URL}/v1/balance`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (response.ok) {
          set({ walletBalance: data.balance });
          return data.balance;
        }
        return null;
      } catch (error) {
        set({ walletBalanceError: 'Failed to fetch wallet balance' });
        return null;
      } finally {
        set({ isLoadingWalletBalance: false });
      }
    }
  },

  getAllTransactions: async () => {
    const { token } = useAuthStore.getState();

    if (token && token !== null) {
      set({
        isLoadingWalletTransactions: true,
        walletTransactionsError: null,
      });
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_PAYMENT_MICROSERVICE_URL}/v1/transactions`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        const transactions = Array.isArray(data) ? data : [data];

        if (response.ok) {
          const mappedTransactions = transactions.map((transaction: any) => ({
            transactionType: transaction.type || 'TopUp',
            transactionId: transaction.id || '1234567890',
            transactionDate: transaction.timestamp || '2025-01-01',
            transactionStatus: transaction.status || 'pending',
            transactionAmount: transaction.amount || 0,
            transactionFee: transaction.fee || 0,
          }));

          set({ walletTransactions: mappedTransactions });
        }
        return null;
      } catch (error) {
        set({ walletTransactionsError: 'Failed to fetch wallet transactions' });
        return null;
      } finally {
        set({ isLoadingWalletTransactions: false });
      }
    }
  },

  topupWallet: async (numberOfUnits: string) => {
    const { token } = useAuthStore.getState();

    if (token && token !== null) {
      set({
        isLoadingTopup: true,
        topupError: null,
      });
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_PAYMENT_MICROSERVICE_URL}/v1/ApplePayTopup`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              Amount: parseInt(numberOfUnits),
            }),
          },
        );

        console.log('response', response);

        if (response.ok) {
          return true;
        }
      } catch (error) {
        set({ topupError: 'Failed to fetch wallet transactions' });
        return false;
      } finally {
        set({ isLoadingTopup: false });
      }
    }
  },

  investToProject: async (numberOfUnits: number, projectId: string) => {
    const { token } = useAuthStore.getState();

    if (token && token !== null) {
      set({
        isLoadingInvestToProject: true,
        investError: null,
      });
      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_INVESTMENT_MICROSERVICE_URL}/v1/invest`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              ProjectId: parseInt(projectId),
              Units: numberOfUnits,
            }),
          },
        );

        if (response.ok) {
          useWalletStore.getState().getWalletBalance();
          return true;
        }
      } catch (error) {
        set({ investError: 'Failed to invest in project' });
        return false;
      } finally {
        set({ isLoadingInvestToProject: false });
      }
    }
  },

  clearAllData: () => {
    set({
      walletBalance: 0,
      walletTransactions: [],
      isLoadingWalletBalance: false,
      isLoadingWalletTransactions: false,
      isLoadingTopup: false,
      isLoadingInvestToProject: false,
      walletTransactionsError: null,
      walletBalanceError: null,
      topupError: null,
      investError: null,
    });
  },
}));
