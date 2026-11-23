'use client';

import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';

const dummyStudents = [
  { name: 'Chioma Okafor', id: 'STU2026014', class: 'SS2 A', subject: 'Mathematics', total: 86, grade: 'A1' },
  { name: 'Chioma Okafor', id: 'STU2026014', class: 'SS2 A', subject: 'Further Mathematics', total: 78, grade: 'A1' },
  { name: 'Tunde Adebayo', id: 'STU2026021', class: 'SS2 A', subject: 'Mathematics', total: 68, grade: 'B2' },
  { name: 'Amina Yusuf', id: 'STU2026033', class: 'SS2 A', subject: 'Mathematics', total: 93, grade: 'A1' },
  { name: 'Amina Yusuf', id: 'STU2026033', class: 'SS2 A', subject: 'Further Mathematics', total: 88, grade: 'A1' },
  { name: 'Emeka Obi', id: 'STU2026040', class: 'SS2 A', subject: 'Mathematics', total: 52, grade: 'C3' },
  { name: 'Folake Bankole', id: 'STU2026047', class: 'SS2 B', subject: 'Mathematics', total: 76, grade: 'A1' },
  { name: 'Ifeanyi Nwa', id: 'STU2026052', class: 'SS2 B', subject: 'Mathematics', total: 64, grade: 'B2' },
];

const getAvatarColor = (name: string) => {
  const colors = [
    'bg-blue-100 text-blue-700',
    'bg-purple-100 text-purple-700',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700',
    'bg-rose-100 text-rose-700',
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export default function TeacherStudentsTable() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSort = searchParams.get('sort') || 'name';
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
        <thead className="border-b border-[#E6E9F0] bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th onClick={() => handleSortClick('name')} className="group cursor-pointer px-5 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Student <SortIcon column="name" /></div>
            </th>
            <th onClick={() => handleSortClick('id')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Student ID <SortIcon column="id" /></div>
            </th>
            <th onClick={() => handleSortClick('class')} className="group cursor-pointer px-3 py-3 hover:text-[#14213D]">
              <div className="flex items-center gap-1.5">Class <SortIcon column="class" /></div>
            </th>
            <th className="px-3 py-3">Subject</th>
            <th onClick={() => handleSortClick('total')} className="group cursor-pointer px-3 py-3 text-center hover:text-[#14213D]">
              <div className="flex items-center justify-center gap-1.5">Total (100) <SortIcon column="total" /></div>
            </th>
            <th className="px-3 py-3 text-center">Grade</th>
            <th className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {dummyStudents.map((row, i) => {
            const initials = row.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            const avatarColor = getAvatarColor(row.name);

            return (
              <tr key={i} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${avatarColor}`}>
                      {initials}
                    </div>
                    <span className="font-semibold text-[#14213D]">{row.name}</span>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-[12px]">{row.id}</td>
                <td className="px-3 py-2.5 text-[12px]">{row.class}</td>
                <td className="px-3 py-2.5 text-[12px] font-medium text-[#14213D]">{row.subject}</td>
                <td className="px-3 py-2.5 text-center font-bold text-[#14213D]">{row.total}</td>
                <td className="px-3 py-2.5 text-center">
                  <span className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    row.grade === 'A1' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 
                    row.grade === 'B2' ? 'bg-[#E3F2FD] text-[#1565C0]' : 
                    'bg-[#FFF8E1] text-[#F57F17]'
                  }`}>
                    {row.grade}
                  </span>
                </td>
                <td className="px-5 py-2.5 text-right">
                  <Link 
                    href={`/teacher/student-result/${row.id}`}
                    className="text-[12px] font-bold text-[#2F5BEA] hover:underline"
                  >
                    View results
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}