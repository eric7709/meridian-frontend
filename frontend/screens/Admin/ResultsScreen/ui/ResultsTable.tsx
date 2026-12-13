'use client';

import Link from 'next/link';
import { Eye } from 'lucide-react';
import type { ResultSheetResponse } from '@/features/resultSheet/types';

const statusStyle: Record<string, string> = {
  APPROVED: 'bg-[#E8F5E9] text-[#2E7D32]',
  PENDING: 'bg-[#FFF8E1] text-[#F57F17]',
  REJECTED: 'bg-[#FFEBEE] text-[#C62828]',
  DRAFT: 'bg-slate-100 text-slate-600',
};

export default function ResultsTable({
  results,
  isLoading,
  isError,
}: {
  results: ResultSheetResponse[];
  isLoading: boolean;
  isError: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Subject / Class</th>
            <th className="px-3 py-3">Teacher</th>
            <th className="px-3 py-3">Submitted On</th>
            <th className="px-3 py-3 text-center">Status</th>
            <th className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {isLoading ? (
            <tr><td colSpan={5} className="p-8 text-center">Loading results…</td></tr>
          ) : isError ? (
            <tr><td colSpan={5} role="alert" className="p-8 text-center text-red-600">Results could not be loaded.</td></tr>
          ) : results.length === 0 ? (
            <tr><td colSpan={5} className="p-8 text-center text-slate-500">No result sheets match these filters.</td></tr>
          ) : results.map((row) => {
            const status = row.status ?? 'DRAFT';
            return (
              <tr key={row.id}>
                <td className="px-5 py-3">
                  <div className="font-bold text-[#14213D]">{row.subjectName ?? '—'}</div>
                  <div className="text-[11px] text-[#8A94A6]">{row.className ?? '—'}</div>
                </td>
                <td className="px-3 py-3 text-[12px]">{row.teacherName ?? row.submittedByName ?? '—'}</td>
                <td className="px-3 py-3 text-[12px]">{row.submittedAt ? new Date(row.submittedAt).toLocaleString() : '—'}</td>
                <td className="px-3 py-3 text-center">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${statusStyle[status] ?? 'bg-slate-100 text-slate-600'}`}>{status}</span>
                </td>
                <td className="px-5 py-3 text-right">
                  {row.id != null && (
                    <Link href={`/admin/results/review/${row.id}`} className="inline-flex h-7 items-center gap-1 rounded border border-[#E6E9F0] px-2 text-[11px] font-semibold text-[#14213D] transition hover:border-[#2F5BEA] hover:text-[#2F5BEA]">
                      <Eye size={12} />View
                    </Link>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
