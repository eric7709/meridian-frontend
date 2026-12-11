import { ClipboardList } from 'lucide-react';
import type { ScoreRosterRow } from '@/features/resultSheet/types';
import Avatar from '../../shared/ui/Avatar';
import Panel, { PanelState } from '../../shared/ui/Panel';
import GradeChip from '../../shared/ui/GradeChip';

interface UploadDetailTableProps {
  rows: ScoreRosterRow[];
  loading: boolean;
}

export default function UploadDetailTable({ rows, loading }: UploadDetailTableProps) {
  return (
    <Panel title="Submitted scores" subtitle="CA is out of 40, exam out of 60" icon={ClipboardList} flush>
      {loading ? (
        <PanelState kind="loading" rows={5} />
      ) : rows.length === 0 ? (
        <PanelState
          kind="empty"
          icon={ClipboardList}
          title="No scores yet"
          message="No scores are available for this result sheet."
        />
      ) : (
        <div className="overflow-x-auto border-t border-[#E6E9F0]">
          <table className="w-full text-left text-[13px] text-[#5B6475]">
            <thead className="border-b border-[#E6E9F0] bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th scope="col" className="px-5 py-3">Student</th>
                <th scope="col" className="px-3 py-3">Student no.</th>
                <th scope="col" className="px-3 py-3 text-right">CA</th>
                <th scope="col" className="px-3 py-3 text-right">Exam</th>
                <th scope="col" className="px-3 py-3 text-right">Total</th>
                <th scope="col" className="px-3 py-3">Grade</th>
                <th scope="col" className="px-5 py-3">Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {rows.map((row, i) => (
                <tr key={row.studentId ?? i} className="transition hover:bg-slate-50/50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={row.studentName} />
                      <span className="font-semibold text-[#14213D]">{row.studentName || '—'}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-mono text-[12px]">{row.studentNo || '—'}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{row.ca ?? '—'}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{row.exam ?? '—'}</td>
                  <td className="px-3 py-3 text-right font-bold tabular-nums text-[#14213D]">{row.total ?? '—'}</td>
                  <td className="px-3 py-3"><GradeChip grade={row.grade} /></td>
                  <td className="px-5 py-3 text-[12px]">{row.remark || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
