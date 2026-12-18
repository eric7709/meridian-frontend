'use client';

import { format } from 'date-fns';
import { History, Loader2 } from 'lucide-react';
import type { TransferHistoryRow } from '@/features/transfer';

interface TransferHistoryTableProps {
  rows: TransferHistoryRow[];
  isLoading?: boolean;
  isError?: boolean;
}

export default function TransferHistoryTable({ rows, isLoading, isError }: TransferHistoryTableProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 p-12 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading history...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-12 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Could not load history</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Check that the API is running, then refresh.</p>
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F4FF]">
          <History size={22} className="text-[#2F5BEA]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold text-[#14213D]">No transfers found</p>
        <p className="mt-1 text-[12px] text-[#8A94A6]">Completed transfers appear here.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[820px] table-fixed text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="w-[18%] px-5 py-3">Date</th>
            <th className="w-[26%] px-3 py-3">Name</th>
            <th className="w-[10%] px-3 py-3">Type</th>
            <th className="w-[14%] px-3 py-3">From</th>
            <th className="w-[14%] px-3 py-3">To</th>
            <th className="px-3 py-3">Transferred by</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {rows.map((row) => (
            <tr key={row.id} className="transition hover:bg-slate-50/50">
              <td className="px-5 py-3 text-[12px]">
                <p>{format(new Date(row.transferredAt), 'd MMM yyyy')}</p>
                <p className="text-[11px] text-[#8A94A6]">{format(new Date(row.transferredAt), 'h:mm a')}</p>
              </td>
              <td className="truncate px-3 py-3 font-semibold text-[#14213D]">{row.name}</td>
              <td className="px-3 py-3 text-[12px]">{row.type}</td>
              <td className="truncate px-3 py-3 text-[12px]">{row.fromBranch ?? '—'}</td>
              <td className="truncate px-3 py-3 text-[12px]">{row.toBranch ?? '—'}</td>
              <td className="truncate px-3 py-3 text-[12px]">{row.transferredBy ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
