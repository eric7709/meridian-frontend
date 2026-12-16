import { Layers3, Plus, Trash2 } from 'lucide-react';
import type { DraftSubjectGroup, SubjectOption } from '../utils/types';
import { accentCard, LINE } from '../utils/ui';

export type { DraftSubjectGroup };

type Props = {
  groups: DraftSubjectGroup[];
  subjects: SubjectOption[];
  selectedIds: Set<number>;
  onAdd: () => void;
  onRemove: (index: number) => void;
  onNameChange: (index: number, name: string) => void;
  onRequiredChange: (index: number, count: number) => void;
  onToggleSubject: (index: number, id: number) => void;
};

export default function OptionalSubjectGroupsEditor({ groups, subjects, selectedIds, onAdd, onRemove, onNameChange, onRequiredChange, onToggleSubject }: Props) {
  return (
    <section style={accentCard('#E08A00')} className="space-y-4 rounded-xl bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers3 size={17} className="text-[#E08A00]" />
          <div>
            <h2 className="text-[15px] font-bold text-[#14213D]">
              Optional subject groups <span className="ml-1 rounded-full bg-[#FFF4E0] px-2 py-0.5 text-[11px] font-bold text-[#B26A00]">{groups.length} {groups.length === 1 ? 'group' : 'groups'}</span>
            </h2>
            <p className="text-[12px] text-[#8A94A6]">Students make the required selection separately in every group.</p>
          </div>
        </div>
        <button type="button" onClick={onAdd} className="inline-flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3 py-2 text-[12px] font-bold text-white hover:bg-[#2549C4]"><Plus size={14} />Add group</button>
      </div>

      {groups.map((g, index) => (
        <div key={index} style={{ border: LINE }} className="rounded-lg bg-[#FCFCFD] p-4">
          <div className="mb-3 flex flex-wrap items-end gap-3">
            <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#FFF4E0] text-[11px] font-bold text-[#B26A00]">{index + 1}</span>
            <label className="min-w-[180px] flex-1 text-[11px] font-bold text-[#5B6475]">
              GROUP NAME
              <input value={g.name} onChange={(e) => onNameChange(index, e.target.value)} placeholder="e.g. Science options" style={{ border: LINE }} className="mt-1 w-full rounded-lg bg-white px-3 py-2 text-[13px] font-normal text-[#14213D] outline-none focus:ring-2 focus:ring-[#2F5BEA]/25" />
            </label>
            <label className="w-36 text-[11px] font-bold text-[#5B6475]">
              CHOOSE HOW MANY
              <input type="number" min={1} max={Math.max(1, g.subjectIds.length)} value={g.requiredSelections} onChange={(e) => onRequiredChange(index, Number(e.target.value))} style={{ border: LINE }} className="mt-1 w-full rounded-lg bg-white px-3 py-2 text-[13px] font-normal text-[#14213D] outline-none focus:ring-2 focus:ring-[#2F5BEA]/25" />
            </label>
            <button type="button" onClick={() => onRemove(index)} aria-label={`Remove ${g.name}`} style={{ border: '1px solid #FBE3E1' }} className="rounded-lg bg-white p-2 text-red-500 hover:bg-red-50"><Trash2 size={15} /></button>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.filter((s) => s.id != null).map((s) => {
              const id = s.id!;
              const inGroup = g.subjectIds.includes(id);
              const compulsory = selectedIds.has(id);
              const otherIndex = groups.findIndex((og, oi) => oi !== index && og.subjectIds.includes(id));
              const blockedBy = !inGroup ? (compulsory ? 'Compulsory' : otherIndex >= 0 ? `In ${groups[otherIndex].name || 'another group'}` : '') : '';
              const disabled = blockedBy !== '';
              return (
                <label
                  key={id}
                  title={disabled ? `${s.name} is already taken: ${blockedBy.toLowerCase()}` : undefined}
                  style={{ border: inGroup ? '1px solid #F1C777' : LINE }}
                  className={`flex items-center gap-2 rounded-lg p-3 text-[13px] transition ${
                    inGroup ? 'cursor-pointer bg-[#FFF9EE]'
                    : disabled ? 'cursor-not-allowed bg-[#F6F7F9] text-[#A0A8B6] opacity-60'
                    : 'cursor-pointer bg-white hover:bg-[#FAFBFD]'}`}
                >
                  <input type="checkbox" checked={inGroup} disabled={disabled} onChange={() => onToggleSubject(index, id)} className="accent-[#E08A00]" />
                  <span className="min-w-0 flex-1">{s.name}</span>
                  {disabled && <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#8A94A6]">{blockedBy}</span>}
                </label>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-[#8A94A6]">{g.subjectIds.length} subjects in this group · students must choose {g.requiredSelections}</p>
        </div>
      ))}

      {!groups.length && <p className="rounded-lg bg-[#F8F9FA] p-4 text-[13px] text-[#8A94A6]">No optional groups yet. Add a group if students need to choose optional subjects.</p>}
    </section>
  );
}
