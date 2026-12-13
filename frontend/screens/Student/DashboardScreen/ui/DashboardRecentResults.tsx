'use client';

import Link from 'next/link';
import { ArrowRight, BarChart3 } from 'lucide-react';
import { usePortalResults } from '@/features/portal/hooks/usePortalResults';

const gradeStyle = (grade?: string): { background: string; color: string } => {
  const g = (grade ?? '').toUpperCase();
  if (g.startsWith('A')) return { background: '#E8F5E9', color: '#2E7D32' };
  if (g.startsWith('B')) return { background: '#E3F2FD', color: '#1565C0' };
  if (g.startsWith('C')) return { background: '#FFF8E1', color: '#B7791F' };
  if (g.startsWith('D') || g.startsWith('E')) return { background: '#FFF3E0', color: '#C2570C' };
  if (g.startsWith('F')) return { background: '#FFEBEE', color: '#C62828' };
  return { background: '#F1F5F9', color: '#475569' };
};

const barColor = (total?: number | null) => (total == null ? '#CBD5E1' : total >= 70 ? '#16A34A' : total >= 50 ? '#2F5BEA' : total >= 40 ? '#F59E0B' : '#DC2626');

export default function DashboardRecentResults() {
  const { data, isPending, isError } = usePortalResults();
  const term = data?.terms?.[0];
  const rows = term?.subjects ?? [];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2F5BEA]" style={{ width: 34, height: 34 }}><BarChart3 size={16} /></div>
          <div>
            <h2 className="text-[14px] font-bold text-[#14213D]">Recent results</h2>
            <p className="text-[11px] text-[#8A94A6]">{data?.sessionLabel ?? 'Current session'}{term?.term ? ` · ${term.term}` : ''}</p>
          </div>
        </div>
        <Link href="/student/results" className="flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#2F5BEA] hover:underline">View all <ArrowRight size={12} /></Link>
      </div>

      {isPending ? <p className="p-5 text-sm text-slate-500">Loading results…</p>
        : isError ? <p role="alert" className="p-5 text-sm text-red-600">Results could not be loaded.</p>
        : rows.length === 0 ? <p className="p-8 text-center text-sm text-slate-500">No published results are available yet.</p>
        : (
          <ul className="divide-y divide-[#F0F2F5]">
            {rows.slice(0, 6).map((row, i) => {
              const total = typeof row.total === 'number' ? row.total : row.total != null ? Number(row.total) : null;
              return (
                <li key={`${row.subjectCode ?? row.subjectName}-${i}`} className="flex items-center gap-4 px-5 py-3 transition hover:bg-slate-50/60">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-[#14213D]">{row.subjectName ?? '—'}</p>
                    <p className="mt-0.5 text-[11px] text-[#8A94A6]">CA {row.ca ?? '—'} · Exam {row.exam ?? '—'}</p>
                  </div>
                  <div className="hidden w-32 sm:block">
                    <div style={{ height: 6, borderRadius: 999, background: '#EEF1F6', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.max(0, Math.min(100, total ?? 0))}%`, background: barColor(total), borderRadius: 999 }} />
                    </div>
                  </div>
                  <p className="w-10 text-right text-[14px] font-extrabold text-[#14213D]">{row.total ?? '—'}</p>
                  <span className="inline-flex w-9 items-center justify-center rounded-md py-1 text-[11px] font-bold" style={gradeStyle(row.grade)}>{row.grade ?? '—'}</span>
                </li>
              );
            })}
          </ul>
        )}
    </div>
  );
}
