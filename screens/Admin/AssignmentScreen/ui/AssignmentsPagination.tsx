'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** 1 … 4 5 6 … 100 — never more than ~7 buttons, however many pages exist. */
const pageWindow = (page: number, totalPages: number): (number | 'gap-start' | 'gap-end')[] => {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const items: (number | 'gap-start' | 'gap-end')[] = [1];
  const from = Math.max(2, page - 1);
  const to = Math.min(totalPages - 1, page + 1);
  if (from > 2) items.push('gap-start');
  for (let n = from; n <= to; n += 1) items.push(n);
  if (to < totalPages - 1) items.push('gap-end');
  items.push(totalPages);
  return items;
};

export default function AssignmentsPagination({ page, totalPages, total, limit, onPageChange }: { page: number; totalPages: number; total: number; limit: number; onPageChange: (page: number) => void }) {
  const items = pageWindow(page, Math.max(1, totalPages));
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E9F0] bg-white p-4">
      <span className="text-xs font-medium text-[#8A94A6]">Showing {start}–{end} of {total} assignments</span>
      <div className="flex flex-wrap items-center gap-1">
        <button aria-label="Previous page" onClick={() => onPageChange(page - 1)} disabled={page <= 1} className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E6E9F0] disabled:opacity-40"><ChevronLeft size={14} /></button>
        {items.map((item) =>
          typeof item === 'string' ? (
            <span key={item} className="px-1 text-xs text-[#8A94A6]">…</span>
          ) : (
            <button key={item} aria-current={page === item ? 'page' : undefined} onClick={() => onPageChange(item)} className={`h-8 min-w-8 rounded-md border px-2 text-xs font-semibold ${page === item ? 'border-[#2F5BEA] bg-[#2F5BEA] text-white' : 'border-[#E6E9F0] text-[#5B6475] hover:bg-slate-50'}`}>{item}</button>
          ),
        )}
        <button aria-label="Next page" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E6E9F0] disabled:opacity-40"><ChevronRight size={14} /></button>
      </div>
    </div>
  );
}
