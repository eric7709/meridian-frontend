'use client';

import Link from 'next/link';
import { User } from 'lucide-react';
import type { EnrollmentResponse } from '@/features/enrollment/types';

interface StudentPlacementTableProps { placements: EnrollmentResponse[]; }

export default function StudentPlacementTable({ placements }: StudentPlacementTableProps) {
  if (placements.length === 0) {
    return <div className="p-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]"><User size={22} className="text-[#2F5BEA]" /></div>
      <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No placements found</p>
      <p className="mt-1 text-[12px] text-[#8A94A6]">Try adjusting the session or class filters.</p>
    </div>;
  }
  return <div className="overflow-x-auto">
    <table className="w-full text-left text-[13px] text-[#5B6475]">
      <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
        <tr><th className="px-5 py-3">Student</th><th className="px-3 py-3">Student No.</th><th className="px-3 py-3">Class</th><th className="px-3 py-3">Session</th><th className="px-5 py-3">Placed On</th></tr>
      </thead>
      <tbody className="divide-y divide-[#F0F2F5]">
        {placements.map((enrollment) => {
          const name = enrollment.studentName ?? 'Unknown student';
          const initials = name.split(' ').filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase();
          return <tr key={enrollment.id} className="transition hover:bg-slate-50/50">
            <td className="px-5 py-3"><Link href={`/admin/students/${enrollment.studentId}`} className="group flex cursor-pointer items-center gap-2.5"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F4FF] text-[11px] font-bold text-[#2F5BEA]">{initials}</div><span className="font-semibold text-[#14213D] group-hover:text-[#2F5BEA] group-hover:underline">{name}</span></Link></td>
            <td className="px-3 py-3 text-[12px] font-mono">{enrollment.studentNo ?? '—'}</td>
            <td className="px-3 py-3 text-[12px] font-semibold text-[#14213D]">{enrollment.className ?? enrollment.classRoomName ?? '—'}</td>
            <td className="px-3 py-3 text-[12px]">{enrollment.sessionLabel ?? '—'}</td>
            <td className="px-5 py-3 text-[12px]">{enrollment.enrolledOn ?? '—'}</td>
          </tr>;
        })}
      </tbody>
    </table>
  </div>;
}
