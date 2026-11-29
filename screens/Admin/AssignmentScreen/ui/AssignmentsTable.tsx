// screens/Admin/AssignmentScreen/ui/AssignmentsTable.tsx
'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  MoreVertical,
  Edit2,
  Trash2,
} from 'lucide-react';
import type { Assignment } from './AssignmentFormModal';

// ───────────────────────────────────────────────────────────
// Dummy Data (replace with API later)
// ───────────────────────────────────────────────────────────
const dummyAssignments: Assignment[] = [
  { id: 1, teacher: 'Mr. O. Adeyemi', subject: 'Mathematics', class: 'SS2 A', session: '2026/2027', students: 38 },
  { id: 2, teacher: 'Mr. O. Adeyemi', subject: 'Further Mathematics', class: 'SS2 A', session: '2026/2027', students: 12 },
  { id: 3, teacher: 'Mrs. C. Belo', subject: 'English Language', class: 'SS2 A', session: '2026/2027', students: 38 },
  { id: 4, teacher: 'Mr. Eze', subject: 'Physics', class: 'SS2 B', session: '2026/2027', students: 41 },
  { id: 5, teacher: 'Ms. Nwosu', subject: 'Chemistry', class: 'SS1 A', session: '2026/2027', students: 35 },
  { id: 6, teacher: 'Mrs. Okoro', subject: 'Biology', class: 'SS1 B', session: '2026/2027', students: 40 },
  { id: 7, teacher: 'Mr. Ibrahim', subject: 'Economics', class: 'SS3 A', session: '2026/2027', students: 22 },
  { id: 8, teacher: 'Mr. Eze', subject: 'Physics', class: 'SS3 B', session: '2026/2027', students: 28 },
];

interface AssignmentsTableProps {
  onEditClick: (assignment: Assignment) => void;
  onDeleteClick: (assignment: Assignment) => void;
}

export default function AssignmentsTable({
  onEditClick,
  onDeleteClick,
}: AssignmentsTableProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // ✅ Which row's action menu is open
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);

  const currentSort = searchParams.get('sort') || 'teacher';
  const currentOrder = searchParams.get('order') || 'asc';

  const handleSortClick = (column: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const newOrder =
      currentSort === column && currentOrder === 'asc' ? 'desc' : 'asc';
    params.set('sort', column);
    params.set('order', newOrder);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (currentSort === column) {
      return currentOrder === 'asc' ? (
        <ChevronUp size={12} className="text-[#2F5BEA]" />
      ) : (
        <ChevronDown size={12} className="text-[#2F5BEA]" />
      );
    }
    return (
      <ChevronsUpDown
        size={12}
        className="text-[#C9D1E3] transition-colors group-hover:text-[#8A94A6]"
      />
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th
              onClick={() => handleSortClick('teacher')}
              className="group cursor-pointer px-5 py-3 hover:text-[#14213D]"
            >
              <div className="flex items-center gap-1.5">
                Teacher <SortIcon column="teacher" />
              </div>
            </th>
            <th
              onClick={() => handleSortClick('subject')}
              className="group cursor-pointer px-3 py-3 hover:text-[#14213D]"
            >
              <div className="flex items-center gap-1.5">
                Subject <SortIcon column="subject" />
              </div>
            </th>
            <th
              onClick={() => handleSortClick('class')}
              className="group cursor-pointer px-3 py-3 hover:text-[#14213D]"
            >
              <div className="flex items-center gap-1.5">
                Class <SortIcon column="class" />
              </div>
            </th>
            <th className="px-3 py-3 text-center">Students</th>
            <th className="px-3 py-3">Session</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {dummyAssignments.map((row) => (
            <tr key={row.id} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <div className="font-semibold text-[#14213D]">{row.teacher}</div>
              </td>
              <td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">
                {row.subject}
              </td>
              <td className="px-3 py-3 text-[12px] font-medium">{row.class}</td>
              <td className="px-3 py-3 text-center font-semibold">
                {row.students}
              </td>
              <td className="px-3 py-3 text-[12px]">{row.session}</td>
              <td className="relative px-5 py-3 text-right">
                <div className="flex items-center justify-end">
                  {/* Three-dot trigger */}
                  <button
                    onClick={() =>
                      setOpenMenuId(openMenuId === row.id ? null : row.id)
                    }
                    className="flex h-7 w-7 items-center justify-center rounded text-[#5B6475] transition-colors hover:bg-[#F4F5F7]"
                  >
                    <MoreVertical size={16} />
                  </button>

                  {/* Dropdown menu */}
                  {openMenuId === row.id && (
                    <>
                      {/* Backdrop to close on outside click */}
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setOpenMenuId(null)}
                      />

                      <div className="absolute right-5 top-10 z-20 w-40 overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-lg">
                        <button
                          onClick={() => {
                            setOpenMenuId(null);
                            onEditClick(row);
                          }}
                          className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] font-medium text-[#14213D] hover:bg-[#F8F9FA]"
                        >
                          <Edit2 size={14} className="text-[#5B6475]" />
                          Edit Assignment
                        </button>
                        <div className="h-px w-full bg-[#F0F2F5]" />
                        <button
                          onClick={() => {
                            setOpenMenuId(null);
                            onDeleteClick(row);
                          }}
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