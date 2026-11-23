'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

export default function AdminStaffDirectoryPagination() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Read current pagination values from URL (defaults: page=1, limit=10)
  const currentPage = Number(searchParams.get('page')) || 1;
  const pageSize = Number(searchParams.get('limit')) || 10;

  // Dummy total count (In production, this would come from your API)
  const totalStaff = 86; 
  const totalPages = Math.ceil(totalStaff / pageSize);

  // 2. Helper to update URL
  const updatePage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    
    // Don't go below page 1 or above total pages
    if (newPage < 1 || newPage > totalPages) return;

    params.set('page', newPage.toString());
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const updatePageSize = (newSize: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('limit', newSize.toString());
    params.set('page', '1'); // Reset to page 1 when changing page size
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Calculate the range being displayed (e.g., 1-10)
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalStaff);

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E6E9F0] p-4 bg-white sm:flex-row">
      
      <div className="flex items-center gap-3">
        <span className="text-[12px] font-medium text-[#8A94A6]">Rows per page:</span>
        
        {/* Page Size Selector */}
        <div className="relative">
          <select 
            value={pageSize}
            onChange={(e) => updatePageSize(Number(e.target.value))}
            className="h-7 appearance-none rounded-md border border-[#E6E9F0] bg-white pl-2 pr-6 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>

        <span className="text-[12px] font-medium text-[#8A94A6] border-l border-[#E6E9F0] pl-3 hidden sm:block">
          Showing {startItem}-{endItem} of {totalStaff} staff
        </span>
      </div>

      <div className="flex items-center gap-1">
        {/* Previous Button */}
        <button 
          onClick={() => updatePage(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#8A94A6] transition hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={14} />
        </button>
        
        {/* Page Numbers (Simplified for demo) */}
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

        {/* Next Button */}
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