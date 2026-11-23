'use client';

import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

const dummyUploads = [
  { id: 'RES-001', subject: 'Mathematics', class: 'SS2 A', session: 'First Term · 2026/27', submittedOn: '12 Oct 2026', status: 'Approved', totalStudents: 38 },
  { id: 'RES-002', subject: 'Further Mathematics', class: 'SS2 A', session: 'First Term · 2026/27', submittedOn: '12 Oct 2026', status: 'Pending', totalStudents: 12 },
  { id: 'RES-003', subject: 'Mathematics', class: 'SS2 B', session: 'First Term · 2026/27', submittedOn: '14 Oct 2026', status: 'Pending', totalStudents: 41 },
  { id: 'RES-004', subject: 'Mathematics', class: 'SS1 A', session: 'First Term · 2026/27', submittedOn: '15 Oct 2026', status: 'Draft', totalStudents: 35 },
  { id: 'RES-005', subject: 'Further Mathematics', class: 'SS1 B', session: 'First Term · 2026/27', submittedOn: '16 Oct 2026', status: 'Approved', totalStudents: 18 },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Approved': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'Pending': return 'bg-[#FFF8E1] text-[#F57F17]';
    case 'Draft': return 'bg-[#F4F6FB] text-[#5B6475]';
    case 'Rejected': return 'bg-[#FFEBEE] text-[#C62828]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function TeacherUploadsTable() {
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
              <div className="flex items-center gap-1.5">Subject & Class <SortIcon column="subject" /></div>
            </th>
            <th onClick={() => handleSortClick('session')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Session / Term <SortIcon column="session" /></div>
            </th>
            <th onClick={() => handleSortClick('totalStudents')} className="group cursor-pointer px-3 py-3 text-center hover:text-[#14213D]">
              <div className="flex items-center justify-center gap-1.5">Students <SortIcon column="totalStudents" /></div>
            </th>
            <th onClick={() => handleSortClick('submittedOn')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Submitted On <SortIcon column="submittedOn" /></div>
            </th>
            <th onClick={() => handleSortClick('status')} className="group cursor-pointer px-3 py-3 text-center hover:text-[#14213D]">
              <div className="flex items-center justify-center gap-1.5">Status <SortIcon column="status" /></div>
            </th>
            <th className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {dummyUploads.map((row) => (
            <tr key={row.id} className="transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <div className="font-bold text-[#14213D]">{row.subject}</div>
                <div className="text-[11px] text-[#8A94A6]">{row.class}</div>
              </td>
              <td className="px-3 py-3 font-medium text-[#5B6475]">{row.session}</td>
              <td className="px-3 py-3 text-center font-semibold">{row.totalStudents}</td>
              <td className="px-3 py-3 text-[12px]">{row.submittedOn}</td>
              <td className="px-3 py-3 text-center">
                <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusColor(row.status)}`}>
                  {row.status}
                </span>
              </td>
              <td className="px-5 py-3 text-right">
                <Link href={`/teacher/results/details/${row.id}`} className="text-[12px] font-bold text-[#2F5BEA] hover:underline">
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}