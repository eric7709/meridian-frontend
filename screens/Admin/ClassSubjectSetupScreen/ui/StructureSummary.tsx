'use client';

import { BookCheck, Layers3, Minus, Plus, Trash2, X } from 'lucide-react';
import type { DraftSubjectGroup, SubjectOption } from '../utils/types';

type Props = {
  subjects: SubjectOption[];
  compulsoryIds: number[];
  groups: DraftSubjectGroup[];
  onRemoveCompulsory: (id: number) => void;
  onRemoveFromGroup: (index: number, id: number) => void;
  onAddGroup: () => void;
  onRemoveGroup: (index: number) => void;
  onNameChange: (index: number, name: string) => void;
  onRequiredChange: (index: number, count: number) => void;
};

const Chip = ({ label, tone, onRemove }: { label: string; tone: 'green' | 'amber'; onRemove: () => void }) => (
  <span className={`inline-flex items-center gap-1 rounded-full py-1 pl-2.5 pr-1 text-[11px] font-semibold ${tone === 'green' ? 'bg-[#E6F6F1] text-[#12805C]' : 'bg-[#FFF4E0] text-[#9A5B00]'}`}>
    {label}
    <button type="button" onClick={onRemove} aria-label={`Remove ${label}`} className="rounded-full p-0.5 hover:bg-black/10"><X size={11} /></button>
  </span>
);

/** What students will actually see: the compulsory list and each optional choice group. */
export default function StructureSummary({ subjects, compulsoryIds, groups, onRemoveCompulsory, onRemoveFromGroup, onAddGroup, onRemoveGroup, onNameChange, onRequiredChange }: Props) {
  const nameOf = (id: number) => subjects.find((s) => s.id === id)?.name ?? `Subject ${id}`;

  return (
    <aside className="space-y-4 xl:sticky xl:top-0 xl:self-start">
      <section className="rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-sm">
        <h2 className="flex items-center gap-2 text-sm font-bold text-[#14213D]"><BookCheck size={16} className="text-[#12805C]" />Compulsory</h2>
        <p className="mt-0.5 text-[11px] text-[#8A94A6]">Given to every student in the class automatically.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {compulsoryIds.length
            ? compulsoryIds.map((id) => <Chip key={id} label={nameOf(id)} tone="green" onRemove={() => onRemoveCompulsory(id)} />)
            : <p className="rounded-lg bg-[#F8F9FA] px-3 py-2 text-[12px] text-[#8A94A6]">Nothing compulsory yet.</p>}
        </div>
      </section>

      <section className="rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-bold text-[#14213D]"><Layers3 size={16} className="text-[#E08A00]" />Optional groups</h2>
            <p className="mt-0.5 text-[11px] text-[#8A94A6]">Students choose separately in each group.</p>
          </div>
          <button type="button" onClick={onAddGroup} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#2F5BEA] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#2549C4]"><Plus size={13} />Group</button>
        </div>

        <div className="mt-3 space-y-3">
          {groups.map((g, index) => {
            const max = Math.max(1, g.subjectIds.length);
            return (
              <div key={index} className="rounded-lg border border-[#F0E3C8] bg-[#FFFCF5] p-3">
                <div className="flex items-center gap-2">
                  <input value={g.name} onChange={(e) => onNameChange(index, e.target.value)} placeholder="e.g. Science options" aria-label="Group name" className="h-8 min-w-0 flex-1 rounded-md border border-[#E6E9F0] bg-white px-2.5 text-[12px] font-semibold text-[#14213D] outline-none focus:border-[#2F5BEA]" />
                  <button type="button" onClick={() => onRemoveGroup(index)} aria-label={`Remove ${g.name || 'group'}`} className="rounded-md border border-[#F4C7C3] bg-white p-1.5 text-[#B42318] hover:bg-[#FDECEA]"><Trash2 size={13} /></button>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#5B6475]">
                  <span>Students choose</span>
                  <div className="inline-flex items-center rounded-md border border-[#E6E9F0] bg-white">
                    <button type="button" onClick={() => onRequiredChange(index, g.requiredSelections - 1)} disabled={g.requiredSelections <= 1} aria-label="Choose fewer" className="p-1.5 text-[#5B6475] hover:bg-slate-50 disabled:opacity-40"><Minus size={12} /></button>
                    <span className="min-w-6 text-center text-[12px] font-bold text-[#14213D]">{g.requiredSelections}</span>
                    <button type="button" onClick={() => onRequiredChange(index, g.requiredSelections + 1)} disabled={g.requiredSelections >= max} aria-label="Choose more" className="p-1.5 text-[#5B6475] hover:bg-slate-50 disabled:opacity-40"><Plus size={12} /></button>
                  </div>
                  <span>of {g.subjectIds.length}</span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {g.subjectIds.length
                    ? g.subjectIds.map((id) => <Chip key={id} label={nameOf(id)} tone="amber" onRemove={() => onRemoveFromGroup(index, id)} />)
                    : <p className="text-[11px] text-[#8A94A6]">Mark subjects as Optional and choose this group.</p>}
                </div>
              </div>
            );
          })}
          {!groups.length && <p className="rounded-lg bg-[#F8F9FA] px-3 py-2 text-[12px] text-[#8A94A6]">No optional groups. Mark a subject as Optional to start one.</p>}
        </div>
      </section>
    </aside>
  );
}
