import { create } from 'zustand';

interface UIState {
  isNewConnectionModalOpen: boolean;
  currentRoute: string;
  openNewConnectionModal: () => void;
  closeNewConnectionModal: () => void;
  setCurrentRoute: (route: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isNewConnectionModalOpen: false,
  currentRoute: '/dashboard',
  
  openNewConnectionModal: () => set({ isNewConnectionModalOpen: true }),
  closeNewConnectionModal: () => set({ isNewConnectionModalOpen: false }),
  setCurrentRoute: (route: string) => set({ currentRoute: route }),
}));
