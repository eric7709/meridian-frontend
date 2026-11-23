'use client';

import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Check, X, Eye, ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';

const dummyPendingResults = [
  { id: 'RES-091', subject: 'Mathematics', class: 'SS2 A', teacher: 'Mr. Adeyemi', students: 38, submittedOn: '12 Oct 2026, 10:45 AM' },
  { id: 'RES-092', subject: 'English Language', class: 'SS2 A', teacher: 'Mrs. Belo', students: 38, submittedOn: '12 Oct 2026, 11:30 AM' },
  { id: 'RES-093', subject: 'Physics', class: 'SS2 B', teacher: 'Mr. Eze', students: 41, submittedOn: '13 Oct 2026, 09:15 AM' },
  { id: 'RES-094', subject: 'Chemistry', class: 'SS1 A', teacher: 'Ms. Nwosu', students: 35, submittedOn: '13 Oct 2026, 02:20 PM' },
  { id: 'RES-095', subject: 'Biology', class: 'SS1 B', teacher: 'Mrs. Okoro', students: 32, submittedOn: '14 Oct 2026, 08:00 AM' },
];

export default function AdminPendingResultsTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get('sort') || 'submittedOn';
  const currentOrder = searchParams.get('order') || 'desc';

  const handleSortClick = (column: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const newOrder = currentSort === column && currentOrder === 'asc' ? 'desc' : 'asc';
    params.set('sort', column);
    params.set('order', newOrder);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (currentSort === column) {
      return currentOrder === 'asc' 
        ? <ChevronUp size={12} className="text-[#2F5BEA]" />
        : <ChevronDown size={12} className="text-[#2F5BEA]" />;
    }
    return <ChevronsUpDown size={12} className="text-[#C9D1E3] transition-colors group-hover:text-[#8A94A6]" />;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3 w-10">
              <input type="checkbox" className="h-3.5 w-3.5 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]" />
            </th>
            <th onClick={() => handleSortClick('subject')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Subject <SortIcon column="subject" /></div>
            </th>
            <th onClick={() => handleSortClick('teacher')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Submitted By <SortIcon column="teacher" /></div>
            </th>
            <th className="px-3 py-3 text-center">Students</th>
            <th onClick={() => handleSortClick('submittedOn')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Submitted On <SortIcon column="submittedOn" /></div>
            </th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {dummyPendingResults.map((row, i) => (
            <tr key={i} className="transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <input type="checkbox" className="h-3.5 w-3.5 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]" />
              </td>
              <td className="px-3 py-3">
                <div className="font-bold text-[#14213D]">{row.subject}</div>
                <div className="text-[11px] text-[#8A94A6]">{row.class}</div>
              </td>
              <td className="px-3 py-3 text-[12px] font-medium">
                {row.teacher}
              </td>
              <td className="px-3 py-3 text-center font-semibold">
                {row.students}
              </td>
              <td className="px-3 py-3 text-[12px]">
                {row.submittedOn}
              </td>
              <td className="px-5 py-3 text-right">
                <div className="flex items-center justify-end gap-1.5">
                  
                  <Link 
                    href={`/admin/results/review/${row.id}`}
                    className="flex h-7 items-center gap-1 rounded border border-[#E6E9F0] bg-white px-2 text-[11px] font-semibold text-[#5B6475] transition hover:bg-slate-50 hover:text-[#14213D]"
                  >
                    <Eye size={12} />
                    View
                  </Link>
                  
                  <button className="flex h-7 w-7 items-center justify-center rounded border border-[#FFCDD2] bg-[#FFEBEE] text-[#C62828] transition hover:bg-[#FFCDD2]" title="Reject">
                    <X size={14} />
                  </button>

                  <button className="flex h-7 w-7 items-center justify-center rounded border border-[#A5D6A7] bg-[#E8F5E9] text-[#2E7D32] transition hover:bg-[#C8E6C9]" title="Approve">
                    <Check size={14} />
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