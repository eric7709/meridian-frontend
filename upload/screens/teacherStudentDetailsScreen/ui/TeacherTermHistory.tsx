'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const dummyHistory = [
  { term: '2026/27 · T1', ca: 34, exam: 52, total: 86, grade: 'A1', remark: 'Excellent' },
  { term: '2025/26 · T3', ca: 31, exam: 51, total: 82, grade: 'A1', remark: 'Excellent' },
  { term: '2025/26 · T2', ca: 30, exam: 46, total: 76, grade: 'A1', remark: 'Excellent' },
  { term: '2025/26 · T1', ca: 26, exam: 38, total: 64, grade: 'B2', remark: 'Very good' },
  // Extra dummy data to demonstrate pagination
  { term: '2024/25 · T3', ca: 28, exam: 42, total: 70, grade: 'A1', remark: 'Excellent' },
  { term: '2024/25 · T2', ca: 25, exam: 35, total: 60, grade: 'B2', remark: 'Very good' },
];

export default function TeacherTermHistory() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Pagination state from URL
  const currentPage = Number(searchParams.get('historyPage')) || 1;
  const pageSize = 4; // Shows 4 rows per page
  const totalItems = dummyHistory.length;
  const totalPages = Math.ceil(totalItems / pageSize);

  const updatePage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('historyPage', newPage.toString());
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Slice the data for the current page
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedData = dummyHistory.slice(startIndex, startIndex + pageSize);

  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <h2 className="text-[14px] font-bold text-[#14213D]">Term history</h2>
        <span className="text-[11px] font-medium text-[#8A94A6]">
          Page {currentPage} of {totalPages}
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th className="px-5 py-3">Term</th>
              <th className="px-3 py-3 text-center">CA (40)</th>
              <th className="px-3 py-3 text-center">EXAM (60)</th>
              <th className="px-3 py-3 text-center">Total</th>
              <th className="px-3 py-3 text-center">Grade</th>
              <th className="px-5 py-3 text-right">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {paginatedData.map((row, i) => (
              <tr key={i} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-3 font-semibold text-[#14213D]">{row.term}</td>
                <td className="px-3 py-3 text-center">{row.ca}</td>
                <td className="px-3 py-3 text-center">{row.exam}</td>
                <td className="px-3 py-3 text-center font-bold text-[#14213D]">{row.total}</td>
                <td className="px-3 py-3 text-center">
                  <span className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-[11px] font-bold ${
                    row.grade === 'A1' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#E3F2FD] text-[#1565C0]'
                  }`}>
                    {row.grade}
                  </span>
                </td>
                <td className="px-5 py-3 text-right text-[12px] font-medium">{row.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between border-t border-[#E6E9F0] p-3 bg-[#F8F9FA]">
        <span className="text-[11px] font-medium text-[#8A94A6]">
          Showing {startIndex + 1}-{Math.min(startIndex + pageSize, totalItems)} of {totalItems}
        </span>
        
        <div className="flex items-center gap-1">
          <button 
            onClick={() => updatePage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#8A94A6] transition hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={12} />
          </button>
          
          {[1, 2].map(page => (
            <button 
              key={page}
              onClick={() => updatePage(page)}
              className={`flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold transition ${
                currentPage === page 
                  ? 'bg-[#2F5BEA] text-white shadow-sm' 
                  : 'text-[#5B6475] hover:bg-slate-50'
              }`}
            >
              {page}
            </button>
          ))}

          <button 
            onClick={() => updatePage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}