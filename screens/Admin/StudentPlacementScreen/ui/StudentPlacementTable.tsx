'use client';

import { useState } from 'react';
import { MoreVertical, Eye, Trash2, User } from 'lucide-react';
import type { EnrollmentResponse } from '../utils/types';

interface StudentPlacementTableProps {
  placements: EnrollmentResponse[];
  onViewClick: (e: EnrollmentResponse) => void;
  onDeleteClick: (e: EnrollmentResponse) => void;
}

export default function StudentPlacementTable({ placements, onViewClick, onDeleteClick }: StudentPlacementTableProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  if (placements.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]"><User size={22} className="text-[#2F5BEA]" /></div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No placements found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Try adjusting filters, or place a student in a class.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Student</th>
            <th className="px-3 py-3">Student No.</th>
            <th className="px-3 py-3">Class</th>
            <th className="px-3 py-3">Session</th>
            <th className="px-3 py-3">Placed On</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {placements.map((e) => (
            <tr key={e.id} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <button onClick={() => onViewClick(e)} className="flex items-center gap-2.5 text-left">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F0F4FF] text-[11px] font-bold text-[#2F5BEA]">
                    {e.studentName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                  </div>
                  <span className="font-semibold text-[#14213D] transition-colors group-hover:text-[#2F5BEA]">{e.studentName}</span>
                </button>
              </td>
              <td className="px-3 py-3 text-[12px] font-mono">{e.studentNo}</td>
              <td className="px-3 py-3 text-[12px] font-semibold text-[#14213D]">{e.className}</td>
              <td className="px-3 py-3 text-[12px]">{e.sessionLabel}</td>
              <td className="px-3 py-3 text-[12px]">{e.enrolledOn}</td>
              <td className="relative px-5 py-3 text-right">
                <div className="flex items-center justify-end">
                  <button onClick={() => setOpenMenuId(openMenuId === e.id ? null : e.id)} className="flex h-7 w-7 items-center justify-center rounded text-[#5B6475] transition-colors hover:bg-[#F4F5F7]">
                    <MoreVertical size={16} />
                  </button>
                  {openMenuId === e.id && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                      <div className="absolute right-5 top-10 z-20 w-48 overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-lg">
                        <button onClick={() => { setOpenMenuId(null); onViewClick(e); }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]">
                          <Eye size={14} className="text-[#5B6475]" /> View Details
                        </button>
                        <div className="h-px w-full bg-[#F0F2F5]" />
                        <button onClick={() => { setOpenMenuId(null); onDeleteClick(e); }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#C62828] hover:bg-[#FFEBEE]">
                          <Trash2 size={14} /> Remove Placement
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
