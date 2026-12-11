import { Check, Save, Users } from 'lucide-react';
import type { ScoreRosterRow } from '@/features/resultSheet/types';
import Avatar from '../../shared/ui/Avatar';
import Panel, { PanelState } from '../../shared/ui/Panel';

export interface ScoreDraft {
  ca: string;
  exam: string;
  remark: string;
}

interface ResultEntryStudentListProps {
  rows: ScoreRosterRow[];
  loading: boolean;
  scores: Record<number, ScoreDraft>;
  editable: boolean;
  savingId: number | null;
  onChange: (id: number, key: keyof ScoreDraft, value: string) => void;
  onSave: (row: ScoreRosterRow) => void;
}

const EMPTY: ScoreDraft = { ca: '', exam: '', remark: '' };

const isDirty = (row: ScoreRosterRow, draft: ScoreDraft) =>
  String(row.ca ?? '') !== draft.ca ||
  String(row.exam ?? '') !== draft.exam;

// Remark badge colours follow the grading scale (red = fail).
const remarkStyle = (total: number | null) => {
  if (total === null) return 'bg-[#F4F6FB] text-[#5B6475]';
  if (total >= 70) return 'bg-[#E8F5E9] text-[#2E7D32]'; // A1
  if (total >= 60) return 'bg-[#E3F2FD] text-[#1565C0]'; // B2
  if (total >= 50) return 'bg-[#FFF8E1] text-[#F57F17]'; // C3
  if (total >= 45) return 'bg-[#FFF3E0] text-[#E65100]'; // D4
  if (total >= 40) return 'bg-[#FFEBEE] text-[#C62828]'; // E5
  return 'bg-[#FFCDD2] text-[#B71C1C]'; // F9 (fail)
};

const inputClass =
  'h-9 w-20 rounded-lg border border-[#E6E9F0] bg-white px-2 text-[13px] tabular-nums text-[#14213D] outline-none transition focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20 disabled:bg-[#F8F9FA] disabled:text-[#8A94A6]';

export default function ResultEntryStudentList({
  rows,
  loading,
  scores,
  editable,
  savingId,
  onChange,
  onSave,
}: ResultEntryStudentListProps) {
  return (
    <Panel
      title="Student score entry"
      subtitle="CA is out of 40 and exam is out of 60. Save each student before submitting."
      icon={Users}
      flush
    >
      {loading ? (
        <PanelState kind="loading" rows={5} />
      ) : rows.length === 0 ? (
        <PanelState
          kind="empty"
          icon={Users}
          title="No students to mark"
          message="No students are enrolled in this class for the selected session."
        />
      ) : (
        <div className="overflow-x-auto border-t border-[#E6E9F0]">
          <table className="w-full text-left text-[13px] text-[#5B6475]">
            <thead className="border-b border-[#E6E9F0] bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th scope="col" className="px-5 py-3">Student</th>
                <th scope="col" className="px-3 py-3">CA / 40</th>
                <th scope="col" className="px-3 py-3">Exam / 60</th>
                <th scope="col" className="px-3 py-3 text-right">Total</th>
                <th scope="col" className="px-3 py-3">Remark</th>
                <th scope="col" className="px-3 py-3">Status</th>
                <th scope="col" className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {rows.map((row, i) => {
                const id = row.studentId ?? i;
                const draft = scores[id] ?? EMPTY;
                const total = draft.ca !== '' && draft.exam !== '' ? Number(draft.ca) + Number(draft.exam) : null;
                const dirty = isDirty(row, draft);
                const saving = savingId === id;
                const name = row.studentName || 'Student';

                return (
                  <tr key={id} className="transition hover:bg-slate-50/50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={row.studentName} />
                        <div>
                          <p className="font-semibold text-[#14213D]">{name}</p>
                          <p className="font-mono text-[10px] text-[#8A94A6]">{row.studentNo || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={40}
                        aria-label={`CA score for ${name}`}
                        value={draft.ca}
                        onChange={(e) => onChange(id, 'ca', e.target.value)}
                        disabled={!editable}
                        className={inputClass}
                      />
                    </td>
                    <td className="px-3 py-3">
                      <input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={60}
                        aria-label={`Exam score for ${name}`}
                        value={draft.exam}
                        onChange={(e) => onChange(id, 'exam', e.target.value)}
                        disabled={!editable}
                        className={inputClass}
                      />
                    </td>
                    <td className="px-3 py-3 text-right font-bold tabular-nums text-[#14213D]">
                      {total === null ? '—' : total.toFixed(1)}
                    </td>
                    <td className="px-3 py-3">
                      {row.marked && row.remark ? (
                        <span
                          className={`inline-block rounded-md px-2 py-1 text-[11px] font-bold ${remarkStyle(
                            row.ca != null && row.exam != null ? Number(row.ca) + Number(row.exam) : null,
                          )}`}
                        >
                          {row.remark}
                        </span>
                      ) : (
                        <span className="text-[#8A94A6]">—</span>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      {dirty && editable ? (
                        <span className="rounded-full bg-[#FFF8E1] px-2 py-0.5 text-[10px] font-bold text-[#F57F17]">
                          Unsaved
                        </span>
                      ) : row.marked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5E9] px-2 py-0.5 text-[10px] font-bold text-[#2E7D32]">
                          <Check size={10} aria-hidden="true" />
                          Saved
                        </span>
                      ) : (
                        <span className="rounded-full bg-[#F4F6FB] px-2 py-0.5 text-[10px] font-bold text-[#5B6475]">
                          Not marked
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onSave(row)}
                        disabled={!editable || !dirty || savingId !== null}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Save size={12} aria-hidden="true" />
                        {saving ? 'Saving…' : 'Save'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
