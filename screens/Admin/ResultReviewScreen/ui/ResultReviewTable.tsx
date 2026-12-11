import { Search } from 'lucide-react';
import type { ScoreRosterRow } from '@/features/resultSheet/types';
import { CARD, gradeFor, initials, type RosterFilter } from '../utils';

interface ResultReviewTableProps {
  loading: boolean;
  allCount: number;
  rows: ScoreRosterRow[];
  total: number;
  marked: number;
  filter: RosterFilter;
  search: string;
  onFilterChange: (value: RosterFilter) => void;
  onSearchChange: (value: string) => void;
}

export default function ResultReviewTable({
  loading,
  allCount,
  rows,
  total,
  marked,
  filter,
  search,
  onFilterChange,
  onSearchChange,
}: ResultReviewTableProps) {
  const tabs: { key: RosterFilter; label: string; count: number }[] = [
    { key: 'all', label: 'All students', count: total },
    { key: 'scored', label: 'Scored', count: marked },
    { key: 'notScored', label: 'Not scored', count: Math.max(0, total - marked) },
  ];

  return (
    <section className={`${CARD} overflow-hidden`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E9F0] p-4">
        <div>
          <h2 className="text-sm font-bold text-[#14213D]">Student score roster</h2>
          <p className="mt-0.5 text-xs text-[#8A94A6]">Review the submitted scores before approving or rejecting.</p>
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name or number"
            aria-label="Search students"
            className="h-9 w-56 rounded-lg border border-[#E6E9F0] bg-white pl-8 pr-3 text-xs outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
        </div>
      </div>

      <div className="flex gap-1 border-b border-[#E6E9F0] bg-[#F8F9FA] px-4 py-2" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={filter === t.key}
            onClick={() => onFilterChange(t.key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              filter === t.key ? 'bg-white text-[#2F5BEA] shadow-sm' : 'text-[#5B6475] hover:text-[#14213D]'
            }`}
          >
            {t.label}
            <span className="ml-1.5 rounded-full bg-[#EEF1F6] px-1.5 py-0.5 text-[10px] text-[#5B6475]">
              {t.count}
            </span>
          </button>
        ))}
      </div>

      {loading ? (
        <p className="p-10 text-center text-sm text-slate-500">Loading student scores…</p>
      ) : rows.length === 0 ? (
        <p className="p-10 text-center text-sm text-slate-500">
          {allCount === 0 ? 'No score rows are available.' : 'No students match your filter.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] text-[#5B6475]">
            <thead className="bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th className="px-5 py-3">Student</th>
                <th className="px-3 py-3 text-right">CA / 40</th>
                <th className="px-3 py-3 text-right">Exam / 60</th>
                <th className="px-3 py-3 text-right">Total</th>
                <th className="px-3 py-3">Grade</th>
                <th className="px-5 py-3">Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {rows.map((r, i) => {
                const g = r.marked ? gradeFor(r.total) : null;
                return (
                  <tr
                    key={r.studentId ?? i}
                    className={`transition hover:bg-slate-50/60 ${r.marked ? '' : 'bg-[#FCFCFD]'}`}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                            g ? g.style : 'bg-[#F4F6FB] text-[#8A94A6]'
                          }`}
                        >
                          {initials(r.studentName)}
                        </span>
                        <div>
                          <p className={`font-semibold ${r.marked ? 'text-[#14213D]' : 'text-[#5B6475]'}`}>
                            {r.studentName || '—'}
                          </p>
                          <p className="font-mono text-[10px] text-[#8A94A6]">{r.studentNo || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums">{r.marked ? r.ca ?? '—' : '—'}</td>
                    <td className="px-3 py-3 text-right tabular-nums">{r.marked ? r.exam ?? '—' : '—'}</td>
                    <td className="px-3 py-3 text-right text-sm font-extrabold tabular-nums text-[#14213D]">
                      {r.marked ? r.total ?? '—' : '—'}
                    </td>
                    <td className="px-3 py-3">
                      {g ? (
                        <span className={`inline-block rounded-md px-2 py-1 text-[11px] font-bold ${g.style}`}>
                          {r.grade || g.grade}
                        </span>
                      ) : (
                        <span className="text-[#C5CBD6]">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      {g ? (
                        <span className={`inline-block rounded-md px-2 py-1 text-[11px] font-bold ${g.style}`}>
                          {r.remark || g.label}
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#F4F6FB] px-2 py-0.5 text-[10px] font-bold text-[#8A94A6]">
                          Not scored
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
