import { Check } from 'lucide-react';

type Subject = { id: number; name: string; code?: string | null };
type Group = { id?: number; name: string; requiredSelections: number; subjects: Subject[] };
type Props = { group: Group; step: number; selectedIds: number[]; locked: boolean; onToggle: (id: number) => void };

/** One optional group: pick exactly the required number; the rest lock once the limit is reached. */
export default function SubjectChoiceGroupCard({ group, step, selectedIds, locked, onToggle }: Props) {
  const count = group.subjects.filter((s) => selectedIds.includes(s.id)).length;
  const done = count === group.requiredSelections;
  return (
    <section className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-wrap items-center gap-3 border-b border-[#F0F2F5] px-5 py-4">
        <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-[13px] font-extrabold ${done ? 'bg-emerald-50 text-emerald-700' : 'bg-[#EEF2FF] text-[#2F5BEA]'}`}>{done ? <Check size={15} /> : step}</span>
        <div>
          <h2 className="text-[15px] font-bold text-[#14213D]">{group.name}</h2>
          <p className="text-[12px] text-[#8A94A6]">Choose {group.requiredSelections} of the {group.subjects.length} subjects below.</p>
        </div>
        <span className={`ml-auto rounded-full px-3 py-1 text-[11px] font-bold ${done ? 'bg-emerald-50 text-emerald-700' : 'bg-[#F0F4FF] text-[#2F5BEA]'}`}>{count} of {group.requiredSelections} chosen</span>
      </div>
      <ul className="grid gap-3 p-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 210px), 1fr))' }}>
        {group.subjects.map((subject) => {
          const checked = selectedIds.includes(subject.id);
          const disabled = locked || (!checked && count >= group.requiredSelections);
          return (
            <li key={subject.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                disabled={disabled && !checked}
                onClick={() => !locked && onToggle(subject.id)}
                className={`flex w-full items-center gap-3 rounded-lg border px-3.5 py-3 text-left transition ${checked ? 'border-[#2F5BEA] bg-[#F0F4FF]' : 'border-[#E6E9F0] bg-white hover:border-[#C9D1E3]'} ${disabled && !checked ? 'cursor-not-allowed opacity-45' : ''}`}
              >
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${checked ? 'border-[#2F5BEA] bg-[#2F5BEA] text-white' : 'border-[#C9D1E3] bg-white'}`}>{checked && <Check size={13} />}</span>
                <span className="min-w-0">
                  <span className="block break-words text-[13px] font-semibold leading-4 text-[#14213D]">{subject.name}</span>
                  {subject.code && <span className="mt-0.5 block font-mono text-[10px] text-[#8A94A6]">{subject.code}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
