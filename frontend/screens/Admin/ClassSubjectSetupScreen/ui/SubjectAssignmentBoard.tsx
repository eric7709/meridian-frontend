'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { DraftSubjectGroup, SubjectMode, SubjectOption } from '../utils/types';

type Props = {
  subjects: SubjectOption[];
  compulsoryIds: number[];
  groups: DraftSubjectGroup[];
  isLoading?: boolean;
  onSetMode: (id: number, mode: SubjectMode) => void;
  onMoveToGroup: (id: number, groupIndex: number | 'new') => void;
};

type Filter = 'all' | SubjectMode;
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'compulsory', label: 'Compulsory' },
  { key: 'optional', label: 'Optional' },
  { key: 'none', label: 'Not offered' },
];
const MODES: { key: SubjectMode; label: string; on: string }[] = [
  { key: 'none', label: 'Off', on: 'bg-slate-600 text-white' },
  { key: 'compulsory', label: 'Compulsory', on: 'bg-[#12805C] text-white' },
  { key: 'optional', label: 'Optional', on: 'bg-[#E08A00] text-white' },
];

/** One row per subject: pick how this class takes it. A subject can only be compulsory or in one optional group. */
export default function SubjectAssignmentBoard({ subjects, compulsoryIds, groups, isLoading, onSetMode, onMoveToGroup }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const rows = useMemo(() => subjects.filter((s) => s.id != null).map((s) => {
    const id = s.id!;
    const groupIndex = groups.findIndex((g) => g.subjectIds.includes(id));
    const mode: SubjectMode = compulsoryIds.includes(id) ? 'compulsory' : groupIndex >= 0 ? 'optional' : 'none';
    return { subject: s, id, mode, groupIndex };
  }), [subjects, compulsoryIds, groups]);

  const counts: Record<Filter, number> = {
    all: rows.length,
    compulsory: rows.filter((r) => r.mode === 'compulsory').length,
    optional: rows.filter((r) => r.mode === 'optional').length,
    none: rows.filter((r) => r.mode === 'none').length,
  };
  const needle = query.trim().toLowerCase();
  const visible = rows.filter((r) =>
    (filter === 'all' || r.mode === filter) &&
    (!needle || (r.subject.name ?? '').toLowerCase().includes(needle) || (r.subject.code ?? '').toLowerCase().includes(needle)));

  return (
    <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="space-y-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4">
        <div>
          <h2 className="text-sm font-bold text-[#14213D]">Subjects</h2>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">Mark each subject as compulsory, optional, or leave it off for this class.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search subjects…" className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-3 text-[12px] text-[#14213D] outline-none placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((f) => (
              <button key={f.key} type="button" onClick={() => setFilter(f.key)} className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${filter === f.key ? 'bg-[#14213D] text-white' : 'bg-white text-[#5B6475] ring-1 ring-[#E6E9F0] hover:bg-slate-50'}`}>
                {f.label} <span className="opacity-70">{counts[f.key]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="p-8 text-center text-[12px] text-[#8A94A6]">Loading subjects…</div>
      ) : !visible.length ? (
        <div className="p-8 text-center text-[12px] text-[#8A94A6]">{rows.length ? 'No subjects match.' : 'There are no subjects yet. Create subjects first.'}</div>
      ) : (
        <ul className="divide-y divide-[#F0F2F5]">
          {visible.map(({ subject, id, mode, groupIndex }) => (
            <li key={id} className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <span className={`h-8 w-1 shrink-0 rounded-full ${mode === 'compulsory' ? 'bg-[#12805C]' : mode === 'optional' ? 'bg-[#E08A00]' : 'bg-[#E6E9F0]'}`} />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#14213D]">{subject.name}</p>
                  {subject.code && <p className="text-[11px] text-[#8A94A6]">{subject.code}</p>}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {mode === 'optional' && (
                  <select
                    aria-label={`Optional group for ${subject.name}`}
                    value={groupIndex}
                    onChange={(e) => onMoveToGroup(id, e.target.value === 'new' ? 'new' : Number(e.target.value))}
                    className="h-8 max-w-[180px] cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-2 text-[12px] font-semibold text-[#14213D] outline-none focus:border-[#2F5BEA]"
                  >
                    {groups.map((g, i) => <option key={i} value={i}>{g.name || `Group ${i + 1}`}</option>)}
                    <option value="new">+ New group</option>
                  </select>
                )}
                <div role="group" aria-label={`How this class takes ${subject.name}`} className="inline-flex rounded-lg bg-[#F1F3F8] p-0.5">
                  {MODES.map((m) => (
                    <button key={m.key} type="button" aria-pressed={mode === m.key} onClick={() => onSetMode(id, m.key)} className={`rounded-md px-3 py-1.5 text-[11px] font-bold transition ${mode === m.key ? `${m.on} shadow-sm` : 'text-[#5B6475] hover:text-[#14213D]'}`}>
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
