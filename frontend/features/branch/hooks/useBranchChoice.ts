'use client';

import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useIsSuperAdmin } from '@/features/auth/hooks/useIsSuperAdmin';
import { useBranchStore } from './useBranchStore';

/** Branch choice for create flows. Superadmins choose from the top bar; others use their assigned branch. */
export const useBranchChoice = () => {
  const isSuperAdmin = useIsSuperAdmin();
  const assignedBranchId = useAuthStore((state) => state.user?.branchId);
  const selectedBranchId = useBranchStore((state) => state.selectedBranchId);
  const setSelectedBranchId = useBranchStore((state) => state.setSelectedBranchId);
  const branchId = isSuperAdmin ? selectedBranchId : (assignedBranchId == null ? '' : String(assignedBranchId));

  return {
    isSuperAdmin,
    branchId,
    setBranchId: setSelectedBranchId,
    scope: isSuperAdmin ? (selectedBranchId || null) : undefined,
    missing: isSuperAdmin && !selectedBranchId,
  };
};
