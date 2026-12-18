import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface BranchState {
  /** Empty string means All branches. This is UI/request context, not an authorization grant. */
  selectedBranchId: string;
  setSelectedBranchId: (branchId: string) => void;
  clearSelectedBranch: () => void;
}

export const useBranchStore = create<BranchState>()(
  persist(
    (set) => ({
      selectedBranchId: '',
      setSelectedBranchId: (selectedBranchId) => set({ selectedBranchId }),
      clearSelectedBranch: () => set({ selectedBranchId: '' }),
    }),
    {
      name: 'meridian-branch-selection',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ selectedBranchId: state.selectedBranchId }),
      skipHydration: true,
    },
  ),
);
