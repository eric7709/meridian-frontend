'use client';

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

export default function FeesFilters({ sessions, sessionId, onSessionChange, terms, termId, onTermChange }: Props) {
  return (
    <div className="sp-card flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between">
      <div role="group" aria-label="Filter by term" className="flex flex-wrap gap-1 rounded-xl bg-[#F4F6FA] p-1">
        {[{ id: 'all', label: 'All terms' }, ...terms].map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={termId === t.id}
            onClick={() => onTermChange(t.id)}
            className={`rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition ${termId === t.id ? 'bg-white text-[#0F1B33] shadow-sm' : 'text-[#667085] hover:text-[#0F1B33]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <select
        aria-label="Filter by academic session"
        value={sessionId}
        onChange={(e) => onSessionChange(e.target.value)}
        className="h-9 cursor-pointer rounded-lg border border-[#E8EBF2] bg-white px-3 text-[12px] font-semibold text-[#0F1B33] outline-none focus:border-[#2F5BEA]"
      >
        <option value="all">All sessions</option>
        {sessions.map((s) => <option key={s.id} value={s.id}>{s.label}{s.isCurrent ? ' (current)' : ''}</option>)}
      </select>
    </div>
  );
}
