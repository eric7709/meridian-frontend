'use client';

import Link from 'next/link';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { useSearchResultSheets } from '@/features/resultSheet/hooks/useSearchResultSheets';
import type { DashboardFilters } from '@/features/dashboard/types';

const shell = 'rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]';

export default function PendingTasks({ filters }: { filters: DashboardFilters | null }) {
  // the count needs the chosen term, so wait until the default period is known
  if (!filters) {
    return (
      <section className={shell}>
        <h2 className="mb-4 text-sm font-bold text-[#14213D]">Action Required</h2>
        <div className="h-[74px] animate-pulse rounded-lg bg-[#F0F2F5]" />
      </section>
    );
  }
  return <PendingTasksContent filters={filters} />;
}

function PendingTasksContent({ filters }: { filters: DashboardFilters }) {
  const pending = useSearchResultSheets({
    status: 'PENDING',
    page: 1,
    limit: 1,
    sessionId: filters.sessionId !== 'all' ? Number(filters.sessionId) : undefined,
    termId: filters.termId !== 'all' ? Number(filters.termId) : undefined,
    minSubmittedAt: filters.from ? `${filters.from}T00:00:00` : undefined,
    maxSubmittedAt: filters.to ? `${filters.to}T23:59:59` : undefined,
  });
  const count = pending.data?.total;
  const scoped = filters.sessionId !== 'all' || filters.termId !== 'all' || Boolean(filters.from || filters.to);

  return (
    <section className={shell}>
      <h2 className="mb-4 text-sm font-bold text-[#14213D]">Action Required</h2>
      {pending.error ? (
        <p className="text-xs text-red-600">Pending result count could not be loaded.</p>
      ) : (
        <Link
          href="/admin/results/pending"
          className="flex items-center justify-between gap-3 rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-4 transition hover:bg-white"
        >
          <div>
            <p className="text-sm font-semibold text-[#14213D]">Review pending result sheets</p>
            <p className="mt-1 text-xs text-[#8A94A6]">
              {pending.isLoading
                ? 'Loading count…'
                : `${count ?? 0} result sheets waiting for review${scoped ? ' in this selection' : ''}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!pending.isLoading && (
              <span className="rounded-full bg-[#FFF8E1] px-2 py-1 text-xs font-bold text-[#F57F17]">{count ?? 0}</span>
            )}
            <AlertCircle size={15} className="text-[#F57F17]" />
            <ArrowRight size={15} className="text-[#8A94A6]" />
          </div>
        </Link>
      )}
    </section>
  );
}
