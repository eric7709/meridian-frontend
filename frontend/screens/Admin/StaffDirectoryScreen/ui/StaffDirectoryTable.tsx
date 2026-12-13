'use client';

import { useRouter } from 'next/navigation';

import type { StaffResponse } from '@/features/staff/types';

const formatStaffNo = (value?: string) => value ? value.replaceAll('/', '') : '—';

const label = (value?: string) => value ? value.toLowerCase().replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()) : '—';

export default function StaffDirectoryTable({ staff, isLoading, isError }: { staff: StaffResponse[]; isLoading: boolean; isError: boolean }) {
  const router = useRouter();
  return <div className="overflow-x-auto"><table className="w-full text-left text-[13px] text-[#5B6475]"><thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]"><tr><th className="px-5 py-3">Name</th><th className="px-3 py-3">Staff ID</th><th className="px-3 py-3">Role</th><th className="px-3 py-3">Department</th><th className="px-3 py-3">Email Address</th><th className="px-3 py-3">Employment</th></tr></thead><tbody className="divide-y divide-[#F0F2F5]">{isLoading ? <tr><td colSpan={6} className="p-8 text-center">Loading staff…</td></tr> : isError ? <tr><td colSpan={6} role="alert" className="p-8 text-center text-red-600">Staff could not be loaded.</td></tr> : !staff.length ? <tr><td colSpan={6} className="p-8 text-center text-slate-500">No staff members match these filters.</td></tr> : staff.map((row) => <tr key={row.id} onClick={() => row.id != null && router.push(`/admin/staff/${row.id}`)} className="cursor-pointer transition hover:bg-[#F7F9FF]"><td className="px-5 py-3 font-semibold text-[#14213D]"><button type="button" className="cursor-pointer text-left hover:text-[#2F5BEA]" onClick={(event) => { event.stopPropagation(); if (row.id != null) router.push(`/admin/staff/${row.id}`); }}>{row.userFullName ?? 'Unnamed staff member'}</button></td><td className="px-3 py-3 text-[12px]">{formatStaffNo(row.staffNo)}</td><td className="px-3 py-3">{label(row.staffRole)}</td><td className="px-3 py-3">{row.departmentName ?? '—'}</td><td className="px-3 py-3">{row.userEmail ?? '—'}</td><td className="px-3 py-3">{label(row.employmentType)}</td></tr>)}</tbody></table></div>;
}
