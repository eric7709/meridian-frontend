'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, ChevronsUpDown, Edit2, MoreVertical } from 'lucide-react';

const dummyStudents = [
  { id: 'STU/2026/014', name: 'Chioma Okafor', class: 'SS2 A', gender: 'Female', dob: '14 May 2009', status: 'Active', color: 'bg-blue-100 text-blue-700' },
  { id: 'STU/2026/021', name: 'Tunde Adebayo', class: 'SS2 A', gender: 'Male', dob: '02 Aug 2009', status: 'Active', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'STU/2026/033', name: 'Amina Yusuf', class: 'SS2 A', gender: 'Female', dob: '21 Nov 2008', status: 'Active', color: 'bg-purple-100 text-purple-700' },
  { id: 'STU/2026/040', name: 'Emeka Obi', class: 'SS2 B', gender: 'Male', dob: '10 Jan 2009', status: 'Suspended', color: 'bg-amber-100 text-amber-700' },
  { id: 'STU/2026/047', name: 'Folake Bankole', class: 'SS2 B', gender: 'Female', dob: '05 Mar 2009', status: 'Active', color: 'bg-teal-100 text-teal-700' },
  { id: 'STU/2026/052', name: 'Ifeanyi Nwa', class: 'SS1 A', gender: 'Male', dob: '18 Sep 2010', status: 'Active', color: 'bg-rose-100 text-rose-700' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'Suspended': return 'bg-[#FFEBEE] text-[#C62828]';
    case 'Graduated': return 'bg-[#E3F2FD] text-[#1565C0]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function AdminStudentDirectoryTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get('sort') || 'id';
  const currentOrder = searchParams.get('order') || 'asc';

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
            <th onClick={() => handleSortClick('id')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Student ID <SortIcon column="id" /></div>
            </th>
            <th onClick={() => handleSortClick('name')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Student Name <SortIcon column="name" /></div>
            </th>
            <th onClick={() => handleSortClick('class')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Class <SortIcon column="class" /></div>
            </th>
            <th className="px-3 py-3">Gender</th>
            <th className="px-3 py-3">Date of Birth</th>
            <th onClick={() => handleSortClick('status')} className="group cursor-pointer px-3 py-3 text-center hover:text-[#14213D]">
              <div className="flex items-center justify-center gap-1.5">Status <SortIcon column="status" /></div>
            </th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {dummyStudents.map((row, i) => (
            <tr key={i} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <input type="checkbox" className="h-3.5 w-3.5 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]" />
              </td>
              <td className="px-3 py-3 text-[12px] font-medium">{row.id}</td>
              <td className="px-3 py-3">
                <div className="flex items-center gap-2.5">
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${row.color}`}>
                    {row.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <span className="font-semibold text-[#14213D]">{row.name}</span>
                </div>
              </td>
              <td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{row.class}</td>
              <td className="px-3 py-3 text-[12px]">{row.gender}</td>
              <td className="px-3 py-3 text-[12px]">{row.dob}</td>
              <td className="px-3 py-3 text-center">
                <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusColor(row.status)}`}>
                  {row.status}
                </span>
              </td>
              <td className="px-5 py-3 text-right">
                <div className="flex items-center justify-end gap-1">
                  <button className="flex h-7 w-7 items-center justify-center rounded text-[#8A94A6] opacity-0 transition-opacity hover:bg-[#F4F5F7] hover:text-[#2F5BEA] group-hover:opacity-100" title="Edit Student">
                    <Edit2 size={14} />
                  </button>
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