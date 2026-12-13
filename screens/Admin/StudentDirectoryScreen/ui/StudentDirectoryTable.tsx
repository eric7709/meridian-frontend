'use client';

import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';
import type { StudentResponse } from '@/features/student/types';

const getStatusColor = (status?: string) => status === 'ACTIVE' ? 'bg-[#E8F5E9] text-[#2E7D32]' : status === 'SUSPENDED' ? 'bg-[#FFEBEE] text-[#C62828]' : status === 'GRADUATED' ? 'bg-[#E3F2FD] text-[#1565C0]' : 'bg-slate-100 text-slate-600';



export default function StudentDirectoryTable({ students, isLoading, isError }: { students: StudentResponse[]; isLoading: boolean; isError: boolean }) {
  
  
  const router = useRouter(); const pathname = usePathname(); const searchParams = useSearchParams();

  const getGender = (gender: string) => {
    if(gender == undefined || gender == null) return "-"
    return gender == "MALE" ? "M" : "F"
  }
  
  const sort = searchParams.get('sort') || 'studentNo'; const order = searchParams.get('order') || 'asc';
  const setSort = (column: string) => { const params = new URLSearchParams(searchParams.toString()); params.set('sort', column); params.set('order', sort === column && order === 'asc' ? 'desc' : 'asc'); router.replace(`${pathname}?${params}`, { scroll: false }); };
  const Sort = ({ column }: { column: string }) => sort === column ? (order === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : <ChevronsUpDown size={12} />;
  return <div className="overflow-x-auto"><table className="w-full text-left text-[13px] text-[#5B6475]"><thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]"><tr><th onClick={() => setSort('userFullName')} className="group cursor-pointer px-5 py-3"><div className="flex items-center gap-1.5">Student Name <Sort column="userFullName" /></div></th><th className="px-3 py-3">Student ID</th><th className="px-3 py-3">Class</th><th className="px-3 py-3">Gender</th><th className="px-3 py-3">Date of Birth</th><th onClick={() => setSort('status')} className="group cursor-pointer px-3 py-3 text-center"><div className="flex items-center justify-center gap-1.5">Status <Sort column="status" /></div></th></tr></thead><tbody className="divide-y divide-[#F0F2F5]">{isLoading ? <tr><td colSpan={7} className="p-8 text-center">Loading students…</td></tr> : isError ? <tr><td colSpan={7} role="alert" className="p-8 text-center text-red-600">Students could not be loaded.</td></tr> : students.length === 0 ? <tr><td colSpan={7} className="p-8 text-center text-slate-500">No students match these filters.</td></tr> : students.map((student, index) => { const name = student.userFullName ?? 'Unnamed student'; return <tr key={student.id ?? index} className="transition hover:bg-slate-50/50"><td className="px-5 py-3"><Link href={`/admin/students/${student.id}`} className="group/name flex cursor-pointer items-center gap-2.5 text-left"><div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-700">{name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</div><span className="font-semibold text-[#14213D] transition group-hover/name:text-blue-700 group-hover/name:underline">{name}</span></Link></td><td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{student.studentNo ?? '—'}</td><td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{student.currentClassName ?? '—'}</td><td className="px-3 py-3 text-[12px]">{getGender(student.gender)}</td><td className="px-3 py-3 text-[12px]">{student.dob ? new Date(`${student.dob}T00:00:00`).toLocaleDateString() : '—'}</td><td className="px-3 py-3 text-center"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${getStatusColor(student.status)}`}>{student.status ?? 'UNKNOWN'}</span></td></tr>; })}</tbody></table></div>;
}
