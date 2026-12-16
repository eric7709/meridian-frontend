import { useBranchStore } from '../hooks/useBranchStore';
import type { BranchRecord } from '../types';

/**
 * Every cache key this feature uses. Everything sits under `branchKeys.all`, so invalidating it
 * refreshes the branch list, the management table and the principal lookups together.
 */
export const branchKeys = {
  all: ['branches'] as const,
  management: (branchId?: string) => [...branchKeys.all, 'management', branchId ?? ''] as const,
  principals: (search?: string) => [...branchKeys.all, 'principals', search ?? ''] as const,
  /** The top-bar branch switcher keeps its own options under this key. */
  switcher: ['branch-switcher-options'] as const,
};

/** Current top-nav selection. Empty string means All branches. */
export const getSelectedBranchId = (): string =>
  useBranchStore.getState().selectedBranchId;

/** "Address, City, State, Country" without the blanks. */
export const branchLocation = (row: BranchRecord): string =>
  [row.address, row.city, row.state, row.country].filter(Boolean).join(', ') || '—';
