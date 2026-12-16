import { Eye } from 'lucide-react';
import type { DraftSubjectGroup, SubjectOption } from '../utils/types';
import { cardStyle, LINE_SOFT } from '../utils/ui';

type Props = { subjects: SubjectOption[]; compulsoryIds: number[]; groups: DraftSubjectGroup[] };

/** Shows the class exactly as a student will experience it, so mistakes are easy to spot before saving. */
export default function StudentPreview({ subjects, compulsoryIds, groups }: Props) {
  const nameOf = (id: number) => subjects.find((s) => s.id === id)?.name ?? `Subject ${id}`;
  const totalChoices = groups.reduce((n, g) => n + Math.min(g.requiredSelections, g.subjectIds.length), 0);
  const emptyGroups = groups.filter((g) => g.subjectIds.length === 0).length;

  return (
    <section style={cardStyle} className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Eye size={17} className="text-[#2F5BEA]" />
          <div>
            <h2 className="text-[15px] font-bold text-[#14213D]">What a student will take</h2>
            <p className="text-[12px] text-[#8A94A6]">{compulsoryIds.length + totalChoices} subjects in total: {compulsoryIds.length} fixed and {totalChoices} chosen by the student.</p>
          </div>
        </div>
      </div>

      {emptyGroups > 0 && (
        <p style={{ border: '1px solid #F6E3B4' }} className="mb-3 rounded-lg bg-[#FFFAEE] px-3 py-2 text-[12px] font-medium text-[#9A5B00]">
          {emptyGroups === 1 ? 'One optional group has' : `${emptyGroups} optional groups have`} no subjects yet. Add subjects or remove the group before saving.
        </p>
      )}

      <div className="grid gap-3 lg:grid-cols-2">
        <div style={{ border: LINE_SOFT }} className="rounded-lg bg-[#F8FBFA] p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#12805C]">Assigned automatically</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {compulsoryIds.length
              ? compulsoryIds.map((id) => <span key={id} className="rounded-full bg-[#E6F6F1] px-2.5 py-1 text-[11px] font-semibold text-[#12805C]">{nameOf(id)}</span>)
              : <span className="text-[12px] text-[#8A94A6]">No compulsory subjects.</span>}
          </div>
        </div>

        <div style={{ border: LINE_SOFT }} className="rounded-lg bg-[#FFFCF5] p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#B26A00]">Student chooses</p>
          <div className="mt-2 space-y-2">
            {groups.length ? groups.map((g, i) => (
              <div key={i}>
                <p className="text-[12px] font-semibold text-[#14213D]">{g.name || `Group ${i + 1}`} <span className="font-normal text-[#8A94A6]">· pick {Math.min(g.requiredSelections, Math.max(g.subjectIds.length, 1))} of {g.subjectIds.length}</span></p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {g.subjectIds.map((id) => <span key={id} className="rounded-full bg-[#FFF1D6] px-2.5 py-1 text-[11px] font-semibold text-[#9A5B00]">{nameOf(id)}</span>)}
                </div>
              </div>
            )) : <span className="text-[12px] text-[#8A94A6]">No optional choices.</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
