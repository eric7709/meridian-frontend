'use client';

import { useMemo, useState } from 'react';
import { Check, Search, User } from 'lucide-react';

export interface TeacherOption {
  value: string;
  label: string;
  /** Already has this subject, class and session: shown but not selectable. */
  assigned?: boolean;
}

interface Props {
  options: TeacherOption[];
  selected: string[];
  onChange: (next: string[]) => void;
}

/** Tick any number of teachers. Search narrows the list; teachers who already have it are greyed out. */
export default function TeacherMultiSelect({ options, selected, onChange }: Props) {
  const [query, setQuery] = useState('');
  const visible = useMemo(
    () => options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase())),
    [options, query],
  );
  const selectable = visible.filter((o) => !o.assigned);
  const allVisibleSelected = selectable.length > 0 && selectable.every((o) => selected.includes(o.value));

  const toggle = (value: string) =>
    onChange(selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value]);
  const toggleAll = () =>
    onChange(allVisibleSelected
      ? selected.filter((v) => !selectable.some((o) => o.value === v))
      : Array.from(new Set([...selected, ...selectable.map((o) => o.value)])));

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]"><User size={12} />Teachers <span className="text-[#C62828]">*</span></label>
        <span className="text-[11px] font-semibold text-[#2F5BEA]">{selected.length} selected</span>
      </div>
      <div className="overflow-hidden rounded-lg border border-[#E6E9F0]">
        <div className="relative border-b border-[#E6E9F0]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search teachers…" className="h-9 w-full bg-white pl-8 pr-3 text-xs outline-none" />
        </div>
        <button type="button" onClick={toggleAll} disabled={!selectable.length} className="w-full border-b border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 text-left text-[11px] font-semibold text-[#5B6475] hover:bg-[#F0F2F5] disabled:opacity-50">
          {allVisibleSelected ? 'Clear shown teachers' : 'Select all shown teachers'}
        </button>
        <ul className="max-h-48 overflow-y-auto overscroll-contain" style={{ maxHeight: 192, overflowY: 'auto' }}>
          {visible.length ? visible.map((o) => {
            const on = selected.includes(o.value);
            return (
              <li key={o.value}>
                <button type="button" disabled={o.assigned} onClick={() => toggle(o.value)} className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs transition ${o.assigned ? 'cursor-not-allowed text-[#A0A8B6]' : 'text-[#14213D] hover:bg-slate-50'}`}>
                  <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${on || o.assigned ? 'border-[#2F5BEA] bg-[#2F5BEA] text-white' : 'border-[#C9D1E3] bg-white'} ${o.assigned ? 'opacity-40' : ''}`}>{(on || o.assigned) && <Check size={11} />}</span>
                  <span className="flex-1">{o.label}</span>
                  {o.assigned && <span className="text-[10px] font-semibold">Already assigned</span>}
                </button>
              </li>
            );
          }) : <li className="px-3 py-4 text-center text-xs text-[#8A94A6]">No teachers match.</li>}
        </ul>
      </div>
    </div>
  );
}
