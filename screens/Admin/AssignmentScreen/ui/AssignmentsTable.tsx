'use client';

import Link from 'next/link';
import { Edit2, Trash2, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import type { TeachingAssignmentResponse } from '@/features/teachingAssignment/types';

interface AssignmentsTableProps {
  showBranch?: boolean;
  rows: TeachingAssignmentResponse[];
  loading: boolean;
  sessionLabels: Record<string, string | undefined>;
  sortBy: string;
  sortDirection: string;
  onSort: (key: string) => void;
  onEditClick: (row: TeachingAssignmentResponse) => void;
  onDeleteClick: (row: TeachingAssignmentResponse) => void;
}

export default function AssignmentsTable({
  showBranch = false,
  rows,
  loading,
  sessionLabels,
  sortBy,
  sortDirection,
  onSort,
  onEditClick,
  onDeleteClick,
}: AssignmentsTableProps) {
  const colSpan = showBranch ? 6 : 5;

  const SortIcon = ({ column }: { column: string }) =>
    sortBy === column ? (
      sortDirection === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
    ) : (
      <ChevronsUpDown size={12} />
    );

  const head = (label: string, key: string, className = 'px-3') => (
    <th onClick={() => onSort(key)} className={`cursor-pointer py-3 hover:text-[#14213D] ${className}`}>
      <span className="inline-flex items-center gap-1">
        {label}
        <SortIcon column={key} />
      </span>
    </th>
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            {head('Teacher', 'teacherName', 'px-5')}
            {head('Subject', 'subjectName')}
            {head('Class', 'className')}
            {showBranch && <th className="px-3 py-3">Branch</th>}
            <th className="px-3 py-3">Session</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#F0F2F5]">
          {loading && (
            <tr>
              <td colSpan={colSpan} className="p-8 text-center">
                Loading teaching assignments…
              </td>
            </tr>
          )}

          {!loading && rows.length === 0 && (
            <tr>
              <td colSpan={colSpan} className="p-8 text-center text-[#8A94A6]">
                No teaching assignments found.
              </td>
            </tr>
          )}

          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/50">
              <td className="px-5 py-3 font-semibold text-[#14213D]">
                {row.teacherId ? (
                  <Link href={`/admin/staff/${row.teacherId}`} className="hover:text-[#2F5BEA] hover:underline">
                    {row.teacherName || '—'}
                  </Link>
                ) : (
                  row.teacherName || '—'
                )}
              </td>
              <td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{row.subjectName || '—'}</td>
              <td className="px-3 py-3 text-[12px]">{row.className || '—'}</td>
              {showBranch && <td className="px-3 py-3 text-[12px]">{row.branchName || '—'}</td>}
              <td className="px-3 py-3 text-[12px]">
                {(row.sessionId && sessionLabels[String(row.sessionId)]) || '—'}
              </td>
              <td className="px-5 py-3">
                <div className="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => onEditClick(row)}
                    aria-label="Edit assignment"
                    title="Edit assignment"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E6E9F0] bg-white text-[#2F5BEA] transition hover:bg-[#EEF2FF]"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteClick(row)}
                    aria-label="Delete assignment"
                    title="Delete assignment"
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