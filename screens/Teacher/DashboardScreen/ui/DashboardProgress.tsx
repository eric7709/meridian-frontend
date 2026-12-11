'use client';

import { BarChart3 } from 'lucide-react';
import type { ResultSheetResponse } from '@/features/resultSheet/types';
import Panel, { PanelState } from '../../shared/ui/Panel';
import { statusStyle } from '../../shared/ui/StatusBadge';

const ORDER = ['APPROVED', 'PENDING', 'DRAFT', 'REJECTED'] as const;

const BAR: Record<(typeof ORDER)[number], string> = {
  APPROVED: 'bg-[#2E7D32]',
  PENDING: 'bg-[#F57F17]',
  DRAFT: 'bg-[#C9D1E3]',
  REJECTED: 'bg-[#C62828]',
};

interface DashboardProgressProps {
  sheets: ResultSheetResponse[];
  isLoading: boolean;
  isError: boolean;
}

export default function DashboardProgress({ sheets, isLoading, isError }: DashboardProgressProps) {
  const counts = ORDER.map((status) => ({
    status,
    count: sheets.filter((s) => (s.status ?? 'DRAFT') === status).length,
  }));
  const total = sheets.length;
  const approved = counts[0].count;

  return (
    <Panel title="Submission progress" subtitle="Your result sheets this term" icon={BarChart3}>
      {isLoading ? (
        <PanelState kind="loading" rows={2} />
      ) : isError ? (
        <PanelState kind="error" title="Could not load progress" />
      ) : total === 0 ? (
        <PanelState
          kind="empty"
          icon={BarChart3}
          title="No result sheets yet"
          message="Open a subject to start entering scores."
        />
      ) : (
        <>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-[#14213D]">{approved}</span>
            <span className="text-[13px] font-medium text-[#5B6475]">of {total} approved</span>
          </div>

          <div
            role="img"
            aria-label={counts.map((c) => `${c.count} ${statusStyle(c.status).label}`).join(', ')}
            className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]"
          >
            {counts
              .filter((c) => c.count > 0)
              .map((c) => (
                <div key={c.status} className={BAR[c.status]} style={{ width: `${(c.count / total) * 100}%` }} />
              ))}
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {counts.map((c) => (
              <div key={c.status} className="flex items-center justify-between text-[12px]">
                <dt className="flex items-center gap-1.5 text-[#5B6475]">
                  <span className={`h-2 w-2 rounded-full ${BAR[c.status]}`} aria-hidden="true" />
                  {statusStyle(c.status).label}
                </dt>
                <dd className="font-bold text-[#14213D]">{c.count}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </Panel>
  );
}
