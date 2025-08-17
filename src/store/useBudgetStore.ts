import { create } from "zustand";

interface BudgetModalState {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const useBudgetModal = create<BudgetModalState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
