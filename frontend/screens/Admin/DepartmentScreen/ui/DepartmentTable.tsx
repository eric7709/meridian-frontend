'use client';

import { useState } from 'react';
import { MoreVertical, Eye, Edit2, Trash2, Building2, Loader2 } from 'lucide-react';
import type { DepartmentResponse } from '@/features/department';

interface DepartmentTableProps {
  departments: DepartmentResponse[];
  isLoading?: boolean;
  isError?: boolean;
  onViewClick: (dept: DepartmentResponse) => void;
  onEditClick: (dept: DepartmentResponse) => void;
  onDeleteClick: (dept: DepartmentResponse) => void;
}

const initials = (name?: string) =>
  (name ?? '')
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

const formatDate = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—';

export default function DepartmentTable({
  departments,
  isLoading,
  isError,
  onViewClick,
  onEditClick,
  onDeleteClick,
}: DepartmentTableProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 p-12 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading departments...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-12 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Could not load departments</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Check that the API is running, then refresh.</p>
      </div>
    );
  }

  if (departments.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]">
          <Building2 size={22} className="text-[#2F5BEA]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No departments found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Try a different search, or create a new department.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Department</th>
            <th className="px-3 py-3">Type</th>
            <th className="px-3 py-3">Code</th>
            <th className="px-3 py-3">Head</th>
            <th className="px-3 py-3">Created</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {departments.map((dept) => {
            const id = dept.id as number;
            return (
              <tr key={id} className="group transition hover:bg-slate-50/50">
                <td className="px-5 py-3">
                  <button onClick={() => onViewClick(dept)} className="flex items-center gap-2.5 text-left">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]">
                      <Building2 size={14} />
                    </div>
                    <p className="font-semibold text-[#14213D] transition-colors group-hover:text-[#2F5BEA]">
                      {dept.name}
                    </p>
                  </button>
                </td>
                <td className="px-3 py-3"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${dept.type === 'STAFF_ONLY' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'}`}>{dept.type === 'STAFF_ONLY' ? 'Staff only' : 'Students & staff'}</span></td>
                <td className="px-3 py-3 font-mono text-[12px] text-[#14213D]">{dept.type === 'STAFF_ONLY' ? <span className="font-sans text-[11px] text-[#A0A8B6]">—</span> : dept.code ?? <span className="font-sans text-[11px] text-amber-700">Not set</span>}</td>
                <td className="px-3 py-3">
                  {dept.headStaffName ? (
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F4FF] text-[10px] font-bold text-[#2F5BEA]">
                        {initials(dept.headStaffName)}
                      </div>
                      <span className="text-[12px] font-medium text-[#14213D]">{dept.headStaffName}</span>
                    </div>
                  ) : (
                    <span className="text-[12px] text-[#8A94A6]">Not assigned</span>
                  )}
                </td>
                <td className="px-3 py-3 text-[12px]">{formatDate(dept.createdAt)}</td>
                <td className="relative px-5 py-3 text-right">
                  <div className="flex items-center justify-end">
                    <button
                      onClick={() => setOpenMenuId(openMenuId === id ? null : id)}
                      className="flex h-7 w-7 items-center justify-center rounded text-[#5B6475] transition-colors hover:bg-[#F4F5F7]"
                      aria-label="Row actions"
                    >
                      <MoreVertical size={16} />
                    </button>

                    {openMenuId === id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                        <div className="absolute right-5 top-10 z-20 w-44 overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-lg">
                          <button
                            onClick={() => { setOpenMenuId(null); onViewClick(dept); }}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]"
                          >
                            <Eye size={14} className="text-[#5B6475]" /> View Department
                          </button>
                          <div className="h-px w-full bg-[#F0F2F5]" />
                          <button
                            onClick={() => { setOpenMenuId(null); onEditClick(dept); }}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]"
                          >
                            <Edit2 size={14} className="text-[#5B6475]" /> Edit Department
                          </button>
                          <div className="h-px w-full bg-[#F0F2F5]" />
                          <button
                            onClick={() => { setOpenMenuId(null); onDeleteClick(dept); }}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#C62828] hover:bg-[#FFEBEE]"
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
