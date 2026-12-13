'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PrefectPaginationProps {
  totalItems: number;
  pageSize?: number;
}

export default function PrefectPagination({ totalItems, pageSize = 10 }: PrefectPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(Number(searchParams.get('page')) || 1, 1), totalPages);

  const updatePage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex flex-col-reverse items-center justify-between gap-3 rounded-b-xl border-t border-[#E6E9F0] bg-white p-4 sm:flex-row">
      <span className="text-[12px] font-medium text-[#8A94A6]">
        Showing {startItem}-{endItem} of {totalItems} posts
      </span>

      <div className="flex items-center gap-1">
        <button
          onClick={() => updatePage(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft size={14} />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => updatePage(page)}
            className={`flex h-7 w-7 items-center justify-center rounded-md text-[12px] font-bold transition ${
              currentPage === page ? 'bg-[#2F5BEA] text-white shadow-sm' : 'text-[#5B6475] hover:bg-slate-50'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => updatePage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
