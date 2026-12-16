'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import PageNumbers from '@/shared/ui/PageNumbers';

export default function StaffDirectoryPagination({ totalStaff }: { totalStaff: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pageSize = Number(searchParams.get('limit')) || 10;
  const totalPages = Math.max(1, Math.ceil(totalStaff / pageSize));
  const currentPage = Math.min(Math.max(Number(searchParams.get('page')) || 1, 1), totalPages);

  const goTo = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPage));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const updatePageSize = (newSize: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('limit', String(newSize));
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const startItem = totalStaff === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalStaff);

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E6E9F0] bg-white p-4 sm:flex-row">
      <div className="flex items-center gap-3">
        <span className="text-[12px] font-medium text-[#8A94A6]">Rows per page:</span>
        <div className="relative">
          <select
            value={pageSize}
            onChange={(e) => updatePageSize(Number(e.target.value))}
            className="h-7 cursor-pointer appearance-none rounded-md border border-[#E6E9F0] bg-white pl-2 pr-6 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none hover:bg-slate-50"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
          <ChevronDown size={12} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>
        <span className="hidden border-l border-[#E6E9F0] pl-3 text-[12px] font-medium text-[#8A94A6] sm:block">
          Showing {startItem}-{endItem} of {totalStaff} staff
        </span>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => goTo(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft size={14} />
        </button>

        <PageNumbers page={currentPage} totalPages={totalPages} onPageChange={goTo} />

        <button
          type="button"
          onClick={() => goTo(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
