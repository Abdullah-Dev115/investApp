import { mockFundImages } from '@/mock/fundData';
import { ImageSourcePropType } from 'react-native';
import { create } from 'zustand';
import { useAuthStore } from './authStore';
import { useWalletStore } from './walletStore';

export type Project = {
  projectId: number;
  projectName: string;
  unitsOwned: number;
  amountInvested: number;
  unitPrice: number;
  currentValue: number;
  investmentDate: string;
  projectStatus: string;
  projectImages: ImageSourcePropType[];

  projectTargetAmount: number;
  projectCurrentAmount: number;
  projectFundingProgress: number;
};

interface PortfolioState {
  totalInvested: number;
  totalValue: number;
  projectsCount: number;

  totalUnits: number;
  projects: Project[];
  currentBalance: number;
  isLoading: boolean;
  error: string | null;

  setTotalInvested: (totalInvested: number) => void;
  setTotalValue: (totalValue: number) => void;
  setProjectsCount: (projectsCount: number) => void;
  setTotalUnits: (totalUnits: number) => void;
  setProjects: (projects: Project[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentBalance: (currentBalance: number) => void;

  getPortfolio: () => void;

  clearAllData: () => void;
}

export const usePortfolioStore = create<PortfolioState>(set => ({
  totalInvested: 0,
  totalValue: 0,
  projectsCount: 0,
  totalUnits: 0,
  projects: [],
  isLoading: false,
  error: null,
  currentBalance: 0,
  setTotalInvested: (totalInvested: number) => set({ totalInvested }),
  setTotalValue: (totalValue: number) => set({ totalValue }),
  setProjectsCount: (projectsCount: number) => set({ projectsCount }),
  setTotalUnits: (totalUnits: number) => set({ totalUnits }),
  setProjects: (projects: Project[]) => set({ projects }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
  setError: (error: string | null) => set({ error }),
  setCurrentBalance: (currentBalance: number) => set({ currentBalance }),

  getPortfolio: async () => {
    const { token } = useAuthStore.getState();
    const { walletBalance, getWalletBalance } = useWalletStore.getState();

    getWalletBalance();

    if (token && token !== null) {
      set({
        isLoading: true,
        error: null,
      });

      try {
        const response = await fetch(
          `${process.env.EXPO_PUBLIC_INVESTMENT_MICROSERVICE_URL}/v1/portfolio`,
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
          const projectsWithImages = data.projects.map((project: any) => ({
            ...project,
            projectImages:
              mockFundImages[Math.floor(Math.random() * mockFundImages.length)],
          }));

          set({
            totalInvested: data.totalInvested,
            totalValue: data.totalValue,
            projectsCount: data.projectCount,
            totalUnits: data.totalUnits,
            projects: projectsWithImages,
            currentBalance: walletBalance,
            isLoading: false,
          });
          return data;
        }
        return null;
      } catch (error) {
        set({ error: 'Failed to fetch portfolio data' });
        return null;
      } finally {
        set({ isLoading: false });
      }
    }
  },

  clearAllData: () => {
    set({
      totalInvested: 0,
      totalValue: 0,
      projectsCount: 0,
      totalUnits: 0,
      projects: [],
      isLoading: false,
      error: null,
      currentBalance: 0,
    });
  },
}));
