'use client';
import Link from 'next/link';
import { Building2, ShieldCheck, ArrowRight } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';

type Branch = { id: number; name: string; active?: boolean };
type Admin = { id: number; role: string };
export default function SuperadminDashboardPage() {
  const branches = useQuery({ queryKey: ['branches'], queryFn: async () => (await axiosInstance.get<Branch[]>(apiPath('/branches'))).data });
  const admins = useQuery({ queryKey: ['superadmin', 'administrators'], queryFn: async () => (await axiosInstance.get<{ data: Admin[] }>(apiPath('/users'), { params: { page: 1, limit: 200 } })).data.data.filter(x => x.role === 'ADMIN' || x.role === 'SUPERADMIN') });
  return <div className="space-y-5"><div><h1 className="text-2xl font-extrabold text-[#14213D]">Superadmin Dashboard</h1><p className="mt-1 text-sm text-[#647084]">Overview of branches and administrator accounts.</p></div><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-[#647084]">Branches</span><Building2 className="text-[#2F5BEA]" size={19}/></div><p className="mt-3 text-3xl font-extrabold text-[#14213D]">{branches.isPending ? '—' : branches.data?.length ?? 0}</p><Link href="/superadmin" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2F5BEA]">Manage branches <ArrowRight size={13}/></Link></div><div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-[#647084]">Administrator accounts</span><ShieldCheck className="text-[#2F5BEA]" size={19}/></div><p className="mt-3 text-3xl font-extrabold text-[#14213D]">{admins.isPending ? '—' : admins.data?.length ?? 0}</p><Link href="/superadmin/administrators" className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2F5BEA]">Manage administrators <ArrowRight size={13}/></Link></div></div></div>;
}
