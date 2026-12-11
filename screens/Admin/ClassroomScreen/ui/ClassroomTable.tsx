'use client';

import { useState } from 'react';
import { MoreVertical, Eye, Edit2, Trash2, GraduationCap, Loader2 } from 'lucide-react';
import type { ClassRoom } from '../utils/types';

interface ClassroomTableProps {
  classes: ClassRoom[];
  isLoading?: boolean;
  isError?: boolean;
  onViewClick: (cls: ClassRoom) => void;
  onEditClick: (cls: ClassRoom) => void;
  onDeleteClick: (cls: ClassRoom) => void;
}

export default function ClassroomTable({
  classes,
  isLoading,
  isError,
  onViewClick,
  onEditClick,
  onDeleteClick,
}: ClassroomTableProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 p-12 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading classrooms...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-12 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Could not load classrooms</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Check that the API is running, then refresh.</p>
      </div>
    );
  }

  if (classes.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]">
          <GraduationCap size={22} className="text-[#2F5BEA]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No classrooms found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Try adjusting your filters, or create a new classroom.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Class</th>
            <th className="px-3 py-3">Level</th>
            <th className="px-3 py-3">Arm</th>
            <th className="px-3 py-3">Form Teacher</th>
            <th className="px-3 py-3">Session</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {classes.map((cls) => (
            <tr key={cls.id} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <button onClick={() => onViewClick(cls)} className="flex items-center gap-2.5 text-left">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]">
                    <GraduationCap size={14} />
                  </div>
                  <span className="font-semibold text-[#14213D] transition-colors group-hover:text-[#2F5BEA]">{cls.name}</span>
                </button>
              </td>
              <td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{cls.level}</td>
              <td className="px-3 py-3 text-[12px]">{cls.arm}</td>
              <td className="px-3 py-3">
                {cls.formTeacherName ? (
                  <span className="text-[12px] font-medium text-[#14213D]">{cls.formTeacherName}</span>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-[#FFF8E1] px-2 py-0.5 text-[10px] font-bold text-[#F57F17]">Unassigned</span>
                )}
              </td>
              <td className="px-3 py-3 text-[12px]">{cls.sessionLabel ?? '—'}</td>
              <td className="relative px-5 py-3 text-right">
                <div className="flex items-center justify-end">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === cls.id ? null : cls.id)}
                    className="flex h-7 w-7 items-center justify-center rounded text-[#5B6475] transition-colors hover:bg-[#F4F5F7]"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {openMenuId === cls.id && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                      <div className="absolute right-5 top-10 z-20 w-44 overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-lg">
                        <button onClick={() => { setOpenMenuId(null); onViewClick(cls); }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]">
                          <Eye size={14} className="text-[#5B6475]" />
                          View Classroom
                        </button>
                        <div className="h-px w-full bg-[#F0F2F5]" />
                        <button onClick={() => { setOpenMenuId(null); onEditClick(cls); }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]">
                          <Edit2 size={14} className="text-[#5B6475]" />
                          Edit Classroom
                        </button>
                        <div className="h-px w-full bg-[#F0F2F5]" />
                        <button onClick={() => { setOpenMenuId(null); onDeleteClick(cls); }} className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#C62828] hover:bg-[#FFEBEE]">
                          <Trash2 size={14} />
                          Delete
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
