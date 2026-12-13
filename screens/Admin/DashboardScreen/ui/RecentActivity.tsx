// RecentActivity.tsx
'use client';

import { useAuditLogRecent } from '@/features/auditLog/hooks';
import type { AuditLogResponse } from '@/features/auditLog/types';

const DOT_STYLES: Record<string, string> = {
  STUDENT: 'bg-blue-100 text-blue-600',
  RESULT: 'bg-emerald-100 text-emerald-600',
  FEE: 'bg-amber-100 text-amber-600',
  STAFF: 'bg-purple-100 text-purple-600',
};
const DEFAULT_DOT = 'bg-slate-100 text-slate-600';

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

function timeAgo(iso?: string): string {
  if (!iso) return '';
  const diffSec = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diffSec) >= secs) return rtf.format(Math.round(diffSec / secs), unit);
  }
  return 'just now';
}

// "STUDENT_ENROLLED" -> "Student Enrolled"
const humanize = (s?: string) =>
  (s ?? 'Activity')
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

interface Props {
  /** Day range (YYYY-MM-DD, inclusive). Empty means the newest entries overall. */
  from?: string;
  to?: string;
}

export default function RecentActivity({ from, to }: Props) {
  const { data: activities = [], isLoading, isError } = useAuditLogRecent({ from, to });
  const ranged = Boolean(from || to);
  const visible = activities.slice(0, 4);

  return (
    <div className="flex h-full flex-col rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Recent Activity</h2>
          <p className="text-[11px] font-medium text-[#8A94A6]">{ranged ? 'Within the chosen dates' : 'Latest across the school'}</p>
        </div>
      </div>

      {isLoading && <ActivitySkeleton />}
      {isError && <p className="text-[11px] text-[#5B6475]">Couldn&apos;t load activity.</p>}
      {!isLoading && !isError && activities.length === 0 && (
        <p className="text-[11px] text-[#5B6475]">{ranged ? 'No activity in this date range.' : 'No recent activity.'}</p>
      )}

      <div className="flex-1 space-y-4">
        {visible.map((activity: AuditLogResponse, i: number) => (
          <div key={activity.id ?? i} className="relative flex gap-3">
            {i !== visible.length - 1 && (
              <div className="absolute left-3 top-8 h-full w-px bg-[#E6E9F0]" />
            )}

            <div
              className={`relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-white ring-1 ring-[#E6E9F0] ${
                DOT_STYLES[activity.entityType?.toUpperCase() ?? ''] ?? DEFAULT_DOT
              }`}
            >
              <div className="h-1.5 w-1.5 rounded-full bg-current" />
            </div>

            <div className="pb-4">
              <p className="text-[12px] font-bold text-[#14213D]">{humanize(activity.action)}</p>
              <p className="mt-0.5 text-[11px] text-[#5B6475]">
                {activity.summary}
                {activity.actorName && ` · ${activity.actorName}`}
              </p>
              <p className="mt-1 text-[10px] font-medium text-[#8A94A6]">{timeAgo(activity.createdAt)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActivitySkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1, 2, 3].map((n) => (
        <div key={n} className="flex animate-pulse gap-3">
          <div className="h-6 w-6 rounded-full bg-[#E6E9F0]" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/2 rounded bg-[#E6E9F0]" />
            <div className="h-3 w-3/4 rounded bg-[#E6E9F0]" />
          </div>
        </div>
      ))}
    </div>
  );
}