'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, ChevronsUpDown, Edit2, MoreVertical } from 'lucide-react';

const dummyStaff = [
  { id: 'STF/2020/001', name: 'Mr. O. Adeyemi', role: 'Teacher', department: 'Sciences', email: 'o.adeyemi@school.edu', status: 'Full-time', color: 'bg-blue-100 text-blue-700' },
  { id: 'STF/2021/045', name: 'Mrs. C. Belo', role: 'Teacher', department: 'Languages', email: 'c.belo@school.edu', status: 'Full-time', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'STF/2022/012', name: 'Ms. N. Nwosu', role: 'Teacher', department: 'Sciences', email: 'n.nwosu@school.edu', status: 'Part-time', color: 'bg-purple-100 text-purple-700' },
  { id: 'STF/2019/008', name: 'Mr. I. Ibrahim', role: 'Teacher', department: 'Commercial', email: 'i.ibrahim@school.edu', status: 'Full-time', color: 'bg-amber-100 text-amber-700' },
  { id: 'STF/2023/088', name: 'Sarah Johnson', role: 'Admin', department: 'Management', email: 's.johnson@school.edu', status: 'Full-time', color: 'bg-teal-100 text-teal-700' },
  { id: 'STF/2024/102', name: 'David Ojo', role: 'IT Support', department: 'Tech', email: 'd.ojo@school.edu', status: 'Contract', color: 'bg-rose-100 text-rose-700' },
];

const getRoleColor = (role: string) => {
  switch (role) {
    case 'Admin': return 'bg-[#FFEBEE] text-[#C62828]';
    case 'Teacher': return 'bg-[#E3F2FD] text-[#1565C0]';
    case 'IT Support': return 'bg-[#F3E8FF] text-[#7E22CE]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Full-time': return 'bg-[#E8F5E9] text-[#2E7D32]';
    case 'Part-time': return 'bg-[#FFF8E1] text-[#F57F17]';
    case 'Contract': return 'bg-[#F4F6FB] text-[#5B6475]';
    default: return 'bg-slate-100 text-slate-600';
  }
};

export default function AdminStaffDirectoryTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Read current sort values from URL
  const currentSort = searchParams.get('sort') || 'name';
  const currentOrder = searchParams.get('order') || 'asc';

  // 2. Update URL on click
  const handleSortClick = (column: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    // Toggle logic
    const newOrder = currentSort === column && currentOrder === 'asc' ? 'desc' : 'asc';
    
    params.set('sort', column);
    params.set('order', newOrder);

    // Replace URL without scrolling or adding to history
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
              <div className="flex items-center gap-1.5">Staff ID <SortIcon column="id" /></div>
            </th>
            <th onClick={() => handleSortClick('name')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Name <SortIcon column="name" /></div>
            </th>
            <th onClick={() => handleSortClick('role')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Role <SortIcon column="role" /></div>
            </th>
            <th className="px-3 py-3">Department</th>
            <th className="px-3 py-3">Email Address</th>
            <th onClick={() => handleSortClick('status')} className="group cursor-pointer px-3 py-3 text-center hover:text-[#14213D]">
              <div className="flex items-center justify-center gap-1.5">Status <SortIcon column="status" /></div>
            </th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {dummyStaff.map((row, i) => (
            <tr key={i} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <input type="checkbox" className="h-3.5 w-3.5 rounded border-[#C9D1E3] text-[#2F5BEA] focus:ring-[#2F5BEA]" />
              </td>
              <td className="px-3 py-3 text-[12px] font-medium">{row.id}</td>
              <td className="px-3 py-3">
                <div className="flex items-center gap-2.5">
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${row.color}`}>
                    {row.name.split(' ').map(n => n[0]).join('').substring(0, 2).replace('.', '')}
                  </div>
                  <span className="font-semibold text-[#14213D]">{row.name}</span>
                </div>
              </td>
              <td className="px-3 py-3">
                <span className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-[10px] font-bold ${getRoleColor(row.role)}`}>
                  {row.role}
                </span>
              </td>
              <td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{row.department}</td>
              <td className="px-3 py-3 text-[12px] text-[#8A94A6]">{row.email}</td>
              <td className="px-3 py-3 text-center">
                <span className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusColor(row.status)}`}>
                  {row.status}
                </span>
              </td>
              <td className="px-5 py-3 text-right">
                <div className="flex items-center justify-end gap-1">
                  <button className="flex h-7 w-7 items-center justify-center rounded text-[#8A94A6] opacity-0 transition-opacity hover:bg-[#F4F5F7] hover:text-[#2F5BEA] group-hover:opacity-100" title="Edit Staff">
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