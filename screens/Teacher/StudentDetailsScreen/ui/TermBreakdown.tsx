import { FileText } from 'lucide-react';
import type { StudentTermResult } from '@/features/student/types';
import GradeChip from '../../shared/ui/GradeChip';
import Panel from '../../shared/ui/Panel';
import { termLabel } from '../../shared/utils/format';

export default function TermBreakdown({ term }: { term: StudentTermResult }) {
  const subjects = term.subjects ?? [];
  return (
    <Panel
      title={termLabel(term.term)}
      subtitle={
        term.average != null
          ? `Average ${Number(term.average).toFixed(1)}%${term.classPosition ? ` · Position ${term.classPosition}${term.classSize ? ` of ${term.classSize}` : ''}` : ''}`
          : undefined
      }
      icon={FileText}
      flush
    >
      {subjects.length === 0 ? (
        <p className="px-5 pb-6 text-center text-[12px] text-[#8A94A6]">No subject scores recorded for this term.</p>
      ) : (
        <div className="overflow-x-auto border-t border-[#E6E9F0]">
          <table className="w-full text-left text-[13px] text-[#5B6475]">
            <thead className="border-b border-[#E6E9F0] bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th scope="col" className="px-5 py-3">Subject</th>
                <th scope="col" className="px-3 py-3 text-right">CA</th>
                <th scope="col" className="px-3 py-3 text-right">Exam</th>
                <th scope="col" className="px-3 py-3 text-right">Total</th>
                <th scope="col" className="px-3 py-3">Grade</th>
                <th scope="col" className="px-5 py-3">Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {subjects.map((s, i) => (
                <tr key={`${s.subjectCode ?? s.subjectName}-${i}`} className="transition hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-semibold text-[#14213D]">{s.subjectName || '—'}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{s.ca ?? '—'}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{s.exam ?? '—'}</td>
                  <td className="px-3 py-3 text-right font-bold tabular-nums text-[#14213D]">{s.total ?? '—'}</td>
                  <td className="px-3 py-3"><GradeChip grade={s.grade} /></td>
                  <td className="px-5 py-3 text-[12px]">{s.remark || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {term.formTeacherRemark && (
        <div className="border-t border-[#E6E9F0] bg-[#F8F9FA] px-5 py-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Form teacher remark</p>
          <p className="mt-1 text-[13px] leading-relaxed text-[#5B6475]">{term.formTeacherRemark}</p>
        </div>
      )}
    </Panel>
  );
}
