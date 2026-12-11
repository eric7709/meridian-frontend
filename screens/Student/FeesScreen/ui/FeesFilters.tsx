'use client';

import { CalendarDays, Layers } from 'lucide-react';

export interface TermChip { id: string; label: string }
interface SessionOption { id: string; label: string; isCurrent: boolean }

interface Props {
  sessions: SessionOption[];
  sessionId: string;
  onSessionChange: (value: string) => void;
  terms: TermChip[];
  termId: string;
  onTermChange: (value: string) => void;
}

const selectClass = 'h-10 w-full cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] font-semibold text-[#14213D] outline-none focus:border-[#2F5BEA]';

export default function FeesFilters({ sessions, sessionId, onSessionChange, terms, termId, onTermChange }: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-[0_2px_12px_rgba(20,33,61,0.04)] sm:grid-cols-2 lg:max-w-2xl">
      <label className="block">
        <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]"><CalendarDays size={12} className="text-[#2F5BEA]" />Session</span>
        <select aria-label="Filter by academic session" value={sessionId} onChange={(e) => onSessionChange(e.target.value)} className={selectClass}>
          <option value="all">All sessions</option>
          {sessions.map((s) => <option key={s.id} value={s.id}>{s.label}{s.isCurrent ? ' (current)' : ''}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]"><Layers size={12} className="text-[#2F5BEA]" />Term</span>
        <select aria-label="Filter by term" value={termId} onChange={(e) => onTermChange(e.target.value)} className={selectClass}>
          <option value="all">All terms</option>
          {terms.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
    </div>
  );
}
