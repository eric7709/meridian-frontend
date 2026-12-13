'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  isFetching: boolean;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export default function FeeManagementPagination(props: Props) {
  const rangeStart = props.total ? (props.page - 1) * props.limit + 1 : 0;
  const rangeEnd = Math.min(props.page * props.limit, props.total);
  const start = Math.max(1, Math.min(props.page - 2, props.totalPages - 4));
  const pageNumbers = Array.from({ length: Math.min(5, props.totalPages) }, (_, index) => start + index);

  return (
    <div className="flex flex-col justify-between gap-3 border-t border-[#E6E9F0] bg-white p-4 sm:flex-row sm:items-center">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-[11px] font-medium text-[#8A94A6]">Showing {rangeStart}–{rangeEnd} of {props.total} payments</span>
        <label className="flex items-center gap-2 text-[11px] text-[#8A94A6]">Rows
          <select value={props.limit} onChange={e => props.onLimitChange(Number(e.target.value))} className="h-7 rounded-md border border-[#E6E9F0] bg-white px-2 text-[11px] font-semibold text-[#5B6475]">
            {[5, 10, 20, 50, 100].map(size => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
      </div>
      <div className="flex items-center gap-1">
        <button aria-label="Previous page" onClick={() => props.onPageChange(props.page - 1)} disabled={props.page <= 1 || props.isFetching} className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] text-[#5B6475] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={14} /></button>
        {pageNumbers.map(number => <button key={number} onClick={() => props.onPageChange(number)} disabled={props.isFetching} className={`flex h-7 min-w-7 items-center justify-center rounded-md px-2 text-[11px] font-bold transition ${props.page === number ? 'bg-[#2F5BEA] text-white shadow-sm' : 'text-[#5B6475] hover:bg-slate-50'}`}>{number}</button>)}
        <button aria-label="Next page" onClick={() => props.onPageChange(props.page + 1)} disabled={props.page >= props.totalPages || props.isFetching} className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E6E9F0] text-[#5B6475] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight size={14} /></button>
      </div>
    </div>
  );
}
