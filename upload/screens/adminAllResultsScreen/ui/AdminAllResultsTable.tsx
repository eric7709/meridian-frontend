'use client';

import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Eye, MoreVertical, ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';

const dummyResults = [
  { id: 'RES-091', subject: 'Mathematics', class: 'SS2 A', teacher: 'Mr. Adeyemi', students: 38, submittedOn: '12 Oct 2026', status: 'Pending' },
  { id: 'RES-092', subject: 'English Language', class: 'SS2 A', teacher: 'Mrs. Belo', students: 38, submittedOn: '12 Oct 2026', status: 'Approved' },
  { id: 'RES-093', subject: 'Physics', class: 'SS2 B', teacher: 'Mr. Eze', students: 41, submittedOn: '13 Oct 2026', status: 'Approved' },
  { id: 'RES-094', subject: 'Chemistry', class: 'SS1 A', teacher: 'Ms. Nwosu', students: 35, submittedOn: '13 Oct 2026', status: 'Rejected' },
  { id: 'RES-095', subject: 'Biology', class: 'SS1 B', teacher: 'Mrs. Okoro', students: 32, submittedOn: '14 Oct 2026', status: 'Pending' },
  { id: 'RES-096', subject: 'Economics', class: 'SS2 B', teacher: 'Mr. Ibrahim', students: 40, submittedOn: '14 Oct 2026', status: 'Approved' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Approved': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'Pending': return 'bg-[#FFF8E1] text-[#F57F17]';
    case 'Rejected': return 'bg-[#FFEBEE] text-[#C62828]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function AdminAllResultsTable() {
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
            <th onClick={() => handleSortClick('subject')} className="group cursor-pointer px-5 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Subject <SortIcon column="subject" /></div>
            </th>
            <th onClick={() => handleSortClick('teacher')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Teacher <SortIcon column="teacher" /></div>
            </th>
            <th className="px-3 py-3 text-center">Students</th>
            <th onClick={() => handleSortClick('submittedOn')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Submitted On <SortIcon column="submittedOn" /></div>
            </th>
            <th onClick={() => handleSortClick('status')} className="group cursor-pointer px-3 py-3 text-center hover:text-[#14213D]">
              <div className="flex items-center justify-center gap-1.5">Status <SortIcon column="status" /></div>
            </th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {dummyResults.map((row, i) => (
            <tr key={i} className="transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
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
              <td className="px-3 py-3 text-center">
                <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusColor(row.status)}`}>
                  {row.status}
                </span>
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
                  
                  <button className="flex h-7 w-7 items-center justify-center rounded text-[#5B6475] transition-colors hover:bg-[#F4F5F7]">
                    <MoreVertical size={16} />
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