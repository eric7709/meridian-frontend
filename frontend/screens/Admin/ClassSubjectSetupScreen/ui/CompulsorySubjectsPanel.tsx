import { BookOpen } from 'lucide-react';
import type { SubjectOption } from '../utils/types';
import { accentCard, LINE } from '../utils/ui';

type Props = {
  subjects: SubjectOption[];
  selectedIds: number[];
  unavailableIds: Set<number>;
  onToggle: (id: number) => void;
  onSelectAll: () => void;
  onClear: () => void;
};

export default function CompulsorySubjectsPanel({ subjects, selectedIds, unavailableIds, onToggle, onSelectAll, onClear }: Props) {
  return (
    <section style={accentCard('#12805C')} className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BookOpen size={17} className="text-[#12805C]" />
          <div>
            <h2 className="text-[15px] font-bold text-[#14213D]">
              Compulsory subjects <span className="ml-1 rounded-full bg-[#E6F6F1] px-2 py-0.5 text-[11px] font-bold text-[#12805C]">{selectedIds.length} selected</span>
            </h2>
            <p className="text-[12px] text-[#8A94A6]">Automatically assigned to every student in this class.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onSelectAll} style={{ border: LINE }} className="rounded-lg bg-white px-3 py-1.5 text-[12px] font-semibold text-[#2F5BEA] hover:bg-[#F7F9FF]">Select all</button>
          <button type="button" onClick={onClear} style={{ border: LINE }} className="rounded-lg bg-white px-3 py-1.5 text-[12px] font-semibold text-[#5B6475] hover:bg-slate-50">Clear</button>
        </div>
      </div>

      {!subjects.length ? (
        <p className="rounded-lg bg-[#F8F9FA] p-4 text-[13px] text-[#8A94A6]">No subjects found.</p>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.filter((s) => s.id != null).map((s) => {
            const id = s.id!;
            const chosen = selectedIds.includes(id);
            const disabled = unavailableIds.has(id) && !chosen;
            return (
              <label
                key={id}
                title={disabled ? `${s.name} is already in an optional group` : undefined}
                style={{ border: chosen ? '1px solid #8FD3B6' : LINE }}
                className={`flex items-center gap-2 rounded-lg p-3 text-[13px] transition ${
                  chosen ? 'cursor-pointer bg-[#F0FAF6]'
                  : disabled ? 'cursor-not-allowed bg-[#F6F7F9] text-[#A0A8B6] opacity-60'
                  : 'cursor-pointer bg-white hover:bg-[#FAFBFD]'}`}
              >
                <input type="checkbox" checked={chosen} disabled={disabled} onChange={() => onToggle(id)} className="accent-[#12805C]" />
                <span className="min-w-0 flex-1">{s.name}</span>
                {disabled && <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#8A94A6]">In optional group</span>}
              </label>
            );
          })}
        </div>
      )}
    </section>
  );
}
