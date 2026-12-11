'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  pageSize: number;
  totalItems: number;
  noun: string;
  onPageChange: (page: number) => void;
}

/** 1 … 4 5 [6] 7 8 … 20, collapsed to a short window around the current page. */
function pageWindow(page: number, totalPages: number): (number | 'gap')[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('gap');
    out.push(p);
  });
  return out;
}

const navButton =
  'flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] bg-white text-[#5B6475] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40';

export default function Pagination({ page, pageSize, totalItems, noun, onPageChange }: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E6E9F0] bg-white p-4 sm:flex-row">
      <span className="text-[12px] font-medium text-[#8A94A6]">
        Showing {start}–{end} of {totalItems} {noun}
      </span>

      <nav aria-label="Pagination" className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className={navButton}
        >
          <ChevronLeft size={14} />
        </button>

        {pageWindow(page, totalPages).map((item, i) =>
          item === 'gap' ? (
            <span key={`gap-${i}`} className="px-1 text-[12px] text-[#8A94A6]" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              type="button"
              key={item}
              aria-current={item === page ? 'page' : undefined}
              onClick={() => onPageChange(item)}
              className={`flex h-7 min-w-7 items-center justify-center rounded-md px-1.5 text-[12px] font-bold transition ${
                item === page ? 'bg-[#2F5BEA] text-white shadow-sm' : 'text-[#5B6475] hover:bg-slate-50'
              }`}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className={navButton}
        >
          <ChevronRight size={14} />
        </button>
      </nav>
    </div>
  );
}
