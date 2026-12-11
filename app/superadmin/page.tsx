'use client';
import { useState, type FormEvent } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { getErrorMessage } from '@/shared/utils/apiError';

type Branch = { id: number; name: string };
const field = 'h-10 rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px]';
const button = 'h-10 rounded-lg bg-[#2F5BEA] px-4 text-[13px] font-semibold text-white';
const useBranches = () => useQuery({
  queryKey: ['branches'],
  queryFn: async () => (await axiosInstance.get<Branch[]>(apiPath('/branches'))).data,
});

export default function BranchesPage() {
  const branches = useBranches();
  const [name, setName] = useState('');
  const add = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await axiosInstance.post(apiPath('/branches'), { name });
      setName('');
      toast.success('Branch added');
      await branches.refetch();
    } catch (error) { toast.error(getErrorMessage(error, 'Could not add the branch.')); }
  };
  const open = (id: number) => {
    localStorage.setItem('branchId', String(id));
    window.location.href = '/admin/dashboard';
  };
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-extrabold text-[#14213D]">Branches</h1>
      <form onSubmit={add} className="flex gap-2">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Branch name" className={field} />
        <button className={button}>Add branch</button>
      </form>
      <ul className="divide-y divide-[#F0F2F5] rounded-2xl bg-white shadow-sm">
        {branches.data?.map((b) => (
          <li key={b.id}>
            <button onClick={() => open(b.id)} className="flex w-full cursor-pointer justify-between px-5 py-4 text-[13px] font-semibold hover:bg-[#F6F8FF]">
              {b.name}<span className="text-[#2F5BEA]">Open</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
