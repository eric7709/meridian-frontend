'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';

type BranchOption = { id: number; name: string };

export default function BranchSwitcher() {
  const queryClient = useQueryClient();
  const selectedBranch = useBranchStore((state) => state.selectedBranchId);
  const setSelectedBranch = useBranchStore((state) => state.setSelectedBranchId);

  const branches = useQuery({
    queryKey: ['branch-switcher-options'],
    queryFn: async () => (await axiosInstance.get<BranchOption[]>(apiPath('/branches/switcher'))).data,
  });

  const choose = (value: string) => {
    setSelectedBranch(value);
    // Refresh branch-scoped data without reloading the entire application.
    void queryClient.invalidateQueries();
  };

  return (
    <select
      aria-label="Select branch"
      value={selectedBranch}
      onChange={(event) => choose(event.target.value)}
      disabled={branches.isLoading || !branches.data?.length}
      className="h-9 max-w-[190px] rounded-lg border border-[#E6E9F0] bg-white px-2 text-[12px] font-semibold text-[#14213D] disabled:opacity-60"
    >
      <option value="">All branches</option>
      {branches.data?.map((branch) => (
        <option key={branch.id} value={String(branch.id)}>{branch.name}</option>
      ))}
    </select>
  );
}
