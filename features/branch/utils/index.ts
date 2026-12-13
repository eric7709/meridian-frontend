import { useBranchStore } from '../hooks/useBranchStore';

export const branchKeys = {
  all: ['branches'] as const,
};

/** Current top-nav selection. Empty string means All branches. */
export const getSelectedBranchId = (): string =>
  useBranchStore.getState().selectedBranchId;
