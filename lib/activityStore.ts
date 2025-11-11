import { create } from 'zustand';

interface ActivityStateProps {
  isActive: boolean;
  setIsUserActive: (isActive: boolean) => void;
  resetActivityTimer: () => void;
  reset: () => void;
}

const useActivityStore = create<ActivityStateProps>(set => ({
  isActive: false,
  setIsUserActive: (isActive: boolean) => set({ isActive }),
  resetActivityTimer: () => set({ isActive: false }),
  reset: () => set({ isActive: false }),
}));

export default useActivityStore;
