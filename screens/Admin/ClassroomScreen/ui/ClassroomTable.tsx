'use client';

import { Eye, Edit2, Trash2, GraduationCap, Loader2 } from 'lucide-react';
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
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {classes.map((cls) => (
            <tr key={cls.id} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <button type="button" onClick={() => onViewClick(cls)} className="flex cursor-pointer items-center gap-2.5 text-left">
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
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => onViewClick(cls)}
                    aria-label="View classroom"
                    title="View classroom"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-[#F4F5F7]"
                  >
                    <Eye size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditClick(cls)}
                    aria-label="Edit classroom"
                    title="Edit classroom"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E6E9F0] bg-white text-[#2F5BEA] transition hover:bg-[#EEF2FF]"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteClick(cls)}
                    aria-label="Delete classroom"
                    title="Delete classroom"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#F4C7C3] bg-white text-[#C62828] transition hover:bg-[#FFEBEE]"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}