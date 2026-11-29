'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function AssignmentsPagination() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get('page')) || 1;
  const totalAssignments = 48;
  const pageSize = 10;
  const totalPages = Math.ceil(totalAssignments / pageSize);

  const updatePage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalAssignments);

  return (
    <div className="flex items-center justify-between border-t border-[#E6E9F0] p-4 bg-white">
      <span className="text-[12px] font-medium text-[#8A94A6]">
        Showing {startItem}-{endItem} of {totalAssignments} assignments
      </span>

      <div className="flex items-center gap-1">
        <button 
          onClick={() => updatePage(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#8A94A6] transition hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={14} />
        </button>
        
        {[1, 2, 3].map(page => (
          <button 
            key={page}
            onClick={() => updatePage(page)}
            className={`flex h-7 w-7 items-center justify-center rounded-md text-[12px] font-bold transition ${
              currentPage === page 
                ? 'bg-[#2F5BEA] text-white shadow-sm' 
                : 'text-[#5B6475] hover:bg-slate-50'
            }`}
          >
            {page}
          </button>
        ))}
        
        <span className="px-1 text-[12px] font-medium text-[#8A94A6]">...</span>
        
        <button 
          onClick={() => updatePage(totalPages)}
          className={`flex h-7 w-7 items-center justify-center rounded-md text-[12px] font-bold transition ${
            currentPage === totalPages 
              ? 'bg-[#2F5BEA] text-white shadow-sm' 
              : 'text-[#5B6475] hover:bg-slate-50'
          }`}
        >
          {totalPages}
        </button>

        <button 
          onClick={() => updatePage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}