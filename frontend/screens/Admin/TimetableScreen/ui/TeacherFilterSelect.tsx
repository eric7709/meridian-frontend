'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, Users, X } from 'lucide-react';

export type TeacherFilterOption = { value: string; label: string };

type Props = {
  /** Whole teachers: every subject they take in this class. Values look like "t:12". */
  teachers: TeacherFilterOption[];
  /** One teacher and one subject, e.g. "Jones Perril - Computer Science". Values look like "a:55". */
  teacherSubjects: TeacherFilterOption[];
  /** The chosen value, or '' for everyone. Only one can be active at a time. */
  value: string;
  onChange: (value: string) => void;
};

const LINE = '1px solid #E4E8F0';

/** One searchable dropdown with two groups. Choosing anything replaces the previous choice. */
export default function TeacherFilterSelect({ teachers, teacherSubjects, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => [...teachers, ...teacherSubjects].find((option) => option.value === value),
    [teachers, teacherSubjects, value],
  );

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onPointer); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const needle = query.trim().toLowerCase();
  const match = (option: TeacherFilterOption) => option.label.toLowerCase().includes(needle);
  const shownTeachers = teachers.filter(match);
  const shownTeacherSubjects = teacherSubjects.filter(match);
  const nothing = !shownTeachers.length && !shownTeacherSubjects.length;

  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
    setQuery('');
  };

  const item = (option: TeacherFilterOption) => {
    const active = option.value === value;
    return (
      <button
        key={option.value}
        type="button"
        role="option"
        aria-selected={active}
        onClick={() => choose(option.value)}
        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition ${active ? 'bg-[#EEF2FF] font-bold text-[#2F5BEA]' : 'font-medium text-[#14213D] hover:bg-[#F4F6FB]'}`}
      >
        <span className="min-w-0 flex-1 truncate">{option.label}</span>
        {active && <Check size={14} className="shrink-0" />}
      </button>
    );
  };

  const groupTitle = (text: string) => (
    <p className="px-2.5 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">{text}</p>
  );

  return (
    <div ref={rootRef} className="relative min-w-0">
      <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
        <Users size={12} className="text-[#2F5BEA]" /> Teacher
      </span>

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{ border: open ? '1px solid #2F5BEA' : LINE }}
        className="flex h-10 w-full items-center justify-between gap-2 rounded-lg bg-white px-3 text-left text-[13px] shadow-sm outline-none transition"
      >
        <span className={`min-w-0 flex-1 truncate ${selected ? 'font-medium text-[#14213D]' : 'text-[#8A94A6]'}`}>
          {selected?.label ?? 'All teachers'}
        </span>
        {selected ? (
          <span
            role="button"
            tabIndex={0}
            aria-label="Show all teachers"
            onClick={(event) => { event.stopPropagation(); choose(''); }}
            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.stopPropagation(); choose(''); } }}
            className="rounded-full p-0.5 text-[#8A94A6] hover:bg-[#F1F3F8] hover:text-[#14213D]"
          >
            <X size={14} />
          </span>
        ) : (
          <ChevronDown size={15} className={`shrink-0 text-[#8A94A6] transition-transform ${open ? 'rotate-180' : ''}`} />
        )}
      </button>

      {open && (
        <div
          style={{ border: LINE, boxShadow: '0 18px 40px rgba(20, 33, 61, 0.14)', zIndex: 60 }}
          className="absolute left-0 top-[calc(100%+6px)] w-full min-w-[280px] overflow-hidden rounded-xl bg-white"
        >
          <div style={{ borderBottom: LINE }} className="p-2">
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search teacher or subject…"
                style={{ border: LINE }}
                className="h-8 w-full rounded-lg bg-[#F8F9FC] pl-8 pr-2 text-[12px] text-[#14213D] outline-none placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/25"
              />
            </div>
          </div>

          <div role="listbox" className="max-h-[300px] overflow-y-auto p-1.5">
            {!needle && (
              <button
                type="button"
                role="option"
                aria-selected={!value}
                onClick={() => choose('')}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-[13px] transition ${!value ? 'bg-[#EEF2FF] font-bold text-[#2F5BEA]' : 'font-medium text-[#14213D] hover:bg-[#F4F6FB]'}`}
              >
                All teachers {!value && <Check size={14} />}
              </button>
            )}

            {shownTeachers.length > 0 && (<>{groupTitle('Teacher · all their subjects')}{shownTeachers.map(item)}</>)}
            {shownTeacherSubjects.length > 0 && (<>{groupTitle('Teacher and subject')}{shownTeacherSubjects.map(item)}</>)}

            {nothing && <p className="px-3 py-4 text-center text-[12px] text-[#8A94A6]">No teacher or subject matches.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
