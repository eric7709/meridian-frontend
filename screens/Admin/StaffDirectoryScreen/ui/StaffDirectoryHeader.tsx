'use client';
import {Shield} from 'lucide-react';
import {useSearchStaff} from '@/features/staff/hooks/useSearchStaff';
export default function StaffDirectoryHeader(){const query=useSearchStaff({page:1,limit:1});return <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm"><div className="flex flex-wrap items-center gap-3"><h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">Staff Directory</h1><span className="inline-flex items-center gap-1 rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#2F5BEA]"><Shield size={12}/>{query.isLoading?'…':`${query.data?.total??0} staff records`}</span></div><p className="mt-1 text-xs text-[#5B6475]">View and manage teaching and administrative staff records.</p></div>}
