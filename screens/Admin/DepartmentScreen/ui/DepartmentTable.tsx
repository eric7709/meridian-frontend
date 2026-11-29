'use client';

import { useState } from 'react';
import { MoreVertical, Eye, Edit2, Trash2, Building2 } from 'lucide-react';
import type { Department } from '../utils/types';

interface DepartmentTableProps {
  departments: Department[];
  onViewClick: (dept: Department) => void;
  onEditClick: (dept: Department) => void;
  onDeleteClick: (dept: Department) => void;
}

export default function DepartmentTable({
  departments,
  onViewClick,
  onEditClick,
  onDeleteClick,
}: DepartmentTableProps) {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  if (departments.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]">
          <Building2 size={22} className="text-[#2F5BEA]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No departments found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Try adjusting your filters, or create a new department.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Department</th>
            <th className="px-3 py-3">Head</th>
            <th className="px-3 py-3 text-center">Teachers</th>
            <th className="px-3 py-3 text-center">Subjects</th>
            <th className="px-3 py-3 text-center">Students</th>
            <th className="px-3 py-3 text-center">Avg</th>
            <th className="px-3 py-3 text-right">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {departments.map((dept) => (
            <tr key={dept.id} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <button onClick={() => onViewClick(dept)} className="flex items-center gap-2.5 text-left">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]">
                    <Building2 size={14} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#14213D] transition-colors group-hover:text-[#2F5BEA]">{dept.name}</p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">{dept.code}</p>
                  </div>
                </button>
              </td>
              <td className="px-3 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F0F4FF] text-[10px] font-bold text-[#2F5BEA]">
                    {dept.headTeacherInitials}
                  </div>
                  <span className="text-[12px] font-medium text-[#14213D]">{dept.headTeacher}</span>
                </div>
              </td>
              <td className="px-3 py-3 text-center font-semibold text-[#14213D]">{dept.teacherCount}</td>
              <td className="px-3 py-3 text-center font-semibold text-[#14213D]">{dept.subjectCount}</td>
              <td className="px-3 py-3 text-center">{dept.studentCount}</td>
              <td className="px-3 py-3 text-center">
                <span className="font-bold text-[#14213D]">{dept.avgScore}</span>
                <span className="ml-1.5 inline-flex items-center justify-center rounded bg-[#E3F2FD] px-1.5 py-0.5 text-[10px] font-bold text-[#1565C0]">
                  {dept.grade}
                </span>
              </td>
              <td className="px-3 py-3 text-right">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    dept.status === 'active' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#F0F2F5] text-[#8A94A6]'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${dept.status === 'active' ? 'bg-[#2E7D32]' : 'bg-[#8A94A6]'}`} />
                  {dept.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="relative px-5 py-3 text-right">
                <div className="flex items-center justify-end">
                  <button
                    onClick={() => setOpenMenuId(openMenuId === dept.id ? null : dept.id)}
                    className="flex h-7 w-7 items-center justify-center rounded text-[#5B6475] transition-colors hover:bg-[#F4F5F7]"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {openMenuId === dept.id && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setOpenMenuId(null)} />
                      <div className="absolute right-5 top-10 z-20 w-44 overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-lg">
                        <button
                          onClick={() => { setOpenMenuId(null); onViewClick(dept); }}
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]"
                        >
                          <Eye size={14} className="text-[#5B6475]" />
                          View Department
                        </button>
                        <div className="h-px w-full bg-[#F0F2F5]" />
                        <button
                          onClick={() => { setOpenMenuId(null); onEditClick(dept); }}
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]"
                        >
                          <Edit2 size={14} className="text-[#5B6475]" />
                          Edit Department
                        </button>
                        <div className="h-px w-full bg-[#F0F2F5]" />
                        <button
                          onClick={() => { setOpenMenuId(null); onDeleteClick(dept); }}
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#C62828] hover:bg-[#FFEBEE]"
                        >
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
