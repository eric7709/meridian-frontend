'use client';

import { useMemo } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

interface StudentPlacementPaginationProps {
  totalItems: number;
  pageSize?: number;
}

type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

export default function StudentPlacementPagination({
  totalItems,
  pageSize = 10,
}: StudentPlacementPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const requestedPage = Number(searchParams.get('page')) || 1;
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);

  const updatePage = (nextPage: number) => {
    const page = Math.min(Math.max(1, nextPage), totalPages);
    if (page === currentPage) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const pageItems = useMemo<PageItem[]>(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    const pages = new Set<number>([1, totalPages]);
    for (let page = Math.max(2, currentPage - 1); page <= Math.min(totalPages - 1, currentPage + 1); page += 1) {
      pages.add(page);
    }

    const sorted = [...pages].sort((a, b) => a - b);
    const result: PageItem[] = [];
    sorted.forEach((page, index) => {
      if (index > 0 && page - sorted[index - 1] > 1) {
        result.push(page - sorted[index - 1] === 2 ? sorted[index - 1] + 1 : index === 1 ? 'ellipsis-start' : 'ellipsis-end');
      }
      result.push(page);
    });
    return result;
  }, [currentPage, totalPages]);

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  const pageButtonClass = (active: boolean) =>
    `flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-semibold transition ${
      active
        ? 'bg-[#2F5BEA] text-white shadow-sm'
        : 'text-[#5B6475] hover:bg-[#F3F5F9]'
    }`;

  return (
    <div className="flex w-full min-w-0 flex-col gap-3 border-t border-[#E6E9F0] bg-white px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
      <span className="shrink-0 text-center text-[11px] font-medium text-[#8A94A6] sm:text-left">
        Showing {startItem}-{endItem} of {totalItems} placements
      </span>

      <nav aria-label="Student placement pages" className="flex min-w-0 max-w-full flex-wrap items-center justify-center gap-1 sm:justify-end">
        <button
          type="button"
          onClick={() => updatePage(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6E9F0] text-[#5B6475] transition hover:bg-[#F3F5F9] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={15} />
        </button>

        {pageItems.map((item) =>
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              onClick={() => updatePage(item)}
              aria-current={currentPage === item ? 'page' : undefined}
              aria-label={`Page ${item}`}
              className={pageButtonClass(currentPage === item)}
            >
              {item}
            </button>
          ) : (
            <span key={item} aria-hidden="true" className="flex h-8 w-6 items-center justify-center text-[#8A94A6]">
              <MoreHorizontal size={16} />
            </span>
          ),
        )}

        <button
          type="button"
          onClick={() => updatePage(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6E9F0] text-[#5B6475] transition hover:bg-[#F3F5F9] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={15} />
        </button>
      </nav>
    </div>
  );
}
