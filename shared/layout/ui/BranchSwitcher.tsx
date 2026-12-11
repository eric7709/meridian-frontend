'use client';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';

export default function BranchSwitcher() {
  const branches = useQuery({
    queryKey: ['branches'],
    queryFn: async () => (await axiosInstance.get<{ id: number; name: string }[]>(apiPath('/branches'))).data,
  });
  const choose = async (value: string) => {
    if (value === 'new') {
      const name = window.prompt('New branch name');
      if (!name?.trim()) return;
      await axiosInstance.post(apiPath('/branches'), { name });
      await branches.refetch();
      return;
    }
    if (value) localStorage.setItem('branchId', value);
    else localStorage.removeItem('branchId');
    window.location.reload(); // drop data cached for the previous branch
  };
  return (
    <select aria-label="Branch" value={typeof window === 'undefined' ? '' : localStorage.getItem('branchId') ?? ''} onChange={(e) => choose(e.target.value)} className="h-9 rounded-lg border border-[#E6E9F0] bg-white px-2 text-[12px] font-semibold text-[#14213D]">
      <option value="">All branches</option>
      {branches.data?.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      <option value="new">+ New branch</option>
    </select>
  );
}
