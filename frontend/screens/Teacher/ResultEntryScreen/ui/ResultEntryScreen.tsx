'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { Lock } from 'lucide-react';
import { usePortalSubjects } from '@/features/portal/hooks/usePortalSubjects';
import { usePortalResultSheets } from '@/features/portal/hooks/usePortalResultSheets';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { useSearchTerms } from '@/features/term/hooks/useSearchTerms';
import {
  useCreateResultSheet,
  useResultSheetScores,
  useResultSheetSaveScore,
  useSubmitResultSheet,
  useUploadResultSheet,
} from '@/features/resultSheet/hooks';
import type { ScoreRosterRow } from '@/features/resultSheet/types';
import { PanelState } from '../../shared/ui/Panel';
import { termLabel } from '../../shared/utils/format';
import ResultEntryHeader from './ResultEntryHeader';
import ResultEntryProgress from './ResultEntryProgress';
import ResultEntryGradingScale from './ResultEntryGradingScale';
import ResultEntryConfirmSubmit from './ResultEntryConfirmSubmit';
import ResultEntryStudentList, { type ScoreDraft } from './ResultEntryStudentList';

const message = (e: unknown, fallback: string) => (e as Error)?.message || fallback;

export default function ResultEntryScreen() {
  const route = useParams<{ id: string }>();
  const assignmentId = Number(route.id);

  // --- Assignment, session, term and the sheet for this assignment ---------------------------
  const subjectsQuery = usePortalSubjects();
  const assignment = subjectsQuery.data?.find((s) => s.assignmentId === assignmentId);
  const sessionsQuery = useSearchAcademicSessions({ page: 1, limit: 100 });
  const session =
    sessionsQuery.data?.data.find((s) => s.label === assignment?.sessionLabel) ||
    sessionsQuery.data?.data.find((s) => s.isCurrent);
  const termsQuery = useSearchTerms({ page: 1, limit: 100 });
  const term = termsQuery.data?.data.find((t) => t.sessionId === session?.id && t.isActive);
  const sheetsQuery = usePortalResultSheets({
    classId: assignment?.classId,
    sessionId: session?.id,
    termId: term?.id,
    page: 1,
    limit: 100,
  });
  const existing = sheetsQuery.data?.data.find((s) => s.assignmentId === assignmentId);

  const create = useCreateResultSheet();
  const [sheetId, setSheetId] = useState<number>();
  const created = useRef(false);

  // Reuse the sheet for this assignment, or open a draft once everything it depends on has loaded.
  useEffect(() => {
    if (existing?.id) {
      setSheetId(existing.id);
      return;
    }
    if (
      assignmentId &&
      assignment?.assignmentId &&
      term?.id &&
      sheetsQuery.isSuccess &&
      !existing &&
      !created.current
    ) {
      created.current = true;
      create.mutate(
        { assignmentId, termId: term.id },
        {
          onSuccess: (sheet) => setSheetId(sheet.id),
          onError: () => {
            created.current = false;
          },
        },
      );
    }
  }, [existing?.id, assignmentId, assignment?.assignmentId, term?.id, sheetsQuery.isSuccess, existing, create]);

  // --- Roster and score entry ------------------------------------------------------------------
  const rosterQuery = useResultSheetScores(sheetId);
  const saveScore = useResultSheetSaveScore();
  const submit = useSubmitResultSheet();
  const upload = useUploadResultSheet();

  const [scores, setScores] = useState<Record<number, ScoreDraft>>({});
  const [savingId, setSavingId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  useEffect(() => {
    if (rosterQuery.data?.rows) {
      setScores(
        Object.fromEntries(
          rosterQuery.data.rows
            .filter((r) => r.studentId)
            .map((r) => [
              r.studentId!,
              { ca: r.ca == null ? '' : String(r.ca), exam: r.exam == null ? '' : String(r.exam), remark: r.remark || '' },
            ]),
        ),
      );
    }
  }, [rosterQuery.data]);

  const rows = rosterQuery.data?.rows ?? [];
  const total = rosterQuery.data?.total ?? rows.length;
  const marked = rosterQuery.data?.marked ?? rows.filter((r) => r.marked).length;
  const unsaved = rows.filter((r) => {
    const d = scores[r.studentId];
    return d !== undefined && (String(r.ca ?? '') !== d.ca || String(r.exam ?? '') !== d.exam);
  }).length;
  const status = rosterQuery.data?.status ?? existing?.status;
  const editable = rosterQuery.data?.status === 'DRAFT';

  const change = (id: number, key: keyof ScoreDraft, value: string) =>
    setScores((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? { ca: '', exam: '', remark: '' }), [key]: value },
    }));

  const saveRow = async (row: ScoreRosterRow) => {
    if (!sheetId || !row.studentId) return;
    const value = scores[row.studentId];
    const ca = Number(value?.ca);
    const exam = Number(value?.exam);
    const invalid =
      value?.ca === '' || value?.exam === '' || !Number.isFinite(ca) || !Number.isFinite(exam) ||
      ca < 0 || ca > 40 || exam < 0 || exam > 60;

    if (invalid) {
      setNotice('');
      setError(`Enter a valid CA (0–40) and exam (0–60) for ${row.studentName || 'this student'}.`);
      return;
    }

    setError('');
    setSavingId(row.studentId);
    try {
      await saveScore.mutateAsync({
        id: sheetId,
        studentId: row.studentId,
        payload: { ca, exam },
      });
      setNotice(`Scores saved for ${row.studentName || 'student'}.`);
    } catch (e) {
      setNotice('');
      setError(message(e, 'Could not save score.'));
    } finally {
      setSavingId(null);
    }
  };

  const handleUpload = async () => {
    if (!sheetId || !uploadFile) return;
    setError('');
    try {
      const result = await upload.mutateAsync({ id: sheetId, file: uploadFile });
      setNotice(`${result.saved ?? 0} score rows uploaded.`);
      setUploadFile(null);
      void rosterQuery.refetch();
    } catch (e) {
      setNotice('');
      setError(message(e, 'Could not upload scores.'));
    }
  };

  const handleSubmit = async () => {
    if (!sheetId) return;
    setError('');
    try {
      await submit.mutateAsync(sheetId);
      setConfirmOpen(false);
      setNotice('Result sheet submitted for admin review.');
    } catch (e) {
      setNotice('');
      setConfirmOpen(false);
      setError(message(e, 'Could not submit result sheet.'));
    }
  };

  // --- Page states -----------------------------------------------------------------------------
  const loading =
    subjectsQuery.isLoading || sessionsQuery.isLoading || termsQuery.isLoading || sheetsQuery.isLoading;

  if (loading) {
    return (
      <div className="rounded-xl border border-[#E6E9F0] bg-white pt-5 shadow-sm">
        <PanelState kind="loading" rows={4} />
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
        <PanelState
          kind="error"
          title="Assignment not available"
          message="This assignment is not in your teaching assignments."
        />
      </div>
    );
  }

  if (!term) {
    return (
      <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
        <PanelState
          kind="empty"
          title="No active term"
          message={`There is no active term available for ${assignment.sessionLabel || 'this session'}.`}
        />
      </div>
    );
  }

  const failure = error || (create.error ? message(create.error, 'Could not open the result sheet.') : '');

  return (
    <div className="min-h-full space-y-4 pb-10 font-sans text-slate-800">
      <ResultEntryHeader
        subject={assignment.subjectName ?? 'Subject'}
        className={assignment.className ?? 'Class'}
        meta={`${termLabel(term.name)} · ${session?.label ?? ''} · Enter scores and submit for review.`}
        status={status}
        file={uploadFile}
        onFileChange={setUploadFile}
        onUpload={handleUpload}
        onSubmit={() => setConfirmOpen(true)}
        uploading={upload.isPending}
        submitting={submit.isPending}
        canUpload={Boolean(sheetId) && editable}
        canSubmit={Boolean(sheetId) && editable}
      />

      {create.isPending && !sheetId && (
        <p className="rounded-lg bg-blue-50 p-3 text-xs text-blue-700">Opening a result sheet…</p>
      )}
      {failure && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
          {failure}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-lg bg-green-50 p-3 text-xs text-green-700">
          {notice}
        </p>
      )}
      {sheetId && rosterQuery.data && !editable && (
        <div className="flex items-start gap-3 rounded-xl border border-[#E6E9F0] bg-white p-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F6FB] text-[#5B6475]">
            <Lock size={14} aria-hidden="true" />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-[#14213D]">This sheet is locked for editing</p>
            <p className="text-[12px] text-[#8A94A6]">
              Only draft sheets can be changed. Scores can still be reviewed below.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col lg:col-span-2">
          <ResultEntryProgress total={total} marked={marked} loading={!rosterQuery.data} />
        </div>
        <ResultEntryGradingScale />
      </div>

      <ResultEntryConfirmSubmit
        open={confirmOpen}
        total={total}
        marked={marked}
        unsaved={unsaved}
        submitting={submit.isPending}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleSubmit}
      />

      <ResultEntryStudentList
        rows={rows}
        loading={rosterQuery.isLoading || !sheetId}
        scores={scores}
        editable={editable}
        savingId={savingId}
        onChange={change}
        onSave={saveRow}
      />
    </div>
  );
}
