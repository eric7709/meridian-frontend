'use client';

import { useMemo, useState } from 'react';
import { X, ArrowUpCircle, Loader2, Search, Repeat2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { useSearchEnrollments } from '@/features/enrollment/hooks/useSearchEnrollments';
import { useEnrollmentPromote } from '@/features/enrollment/hooks/useEnrollmentPromote';
import PromoteNextSessionForm from './PromoteNextSessionForm';
import type { PromoteRequest } from '@/features/enrollment/types';

interface Props { onClose: () => void; }
const LEVEL_ORDER = ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'];

export default function StudentPlacementPromoteModal({ onClose }: Props) {
  const [fromClassId, setFromClassId] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [search, setSearch] = useState('');
  const [showReview, setShowReview] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const classesQuery = useSearchClassRooms({ page: 1, limit: 200 });
  const sessionsQuery = useSearchAcademicSessions({ page: 1, limit: 100 });
  const classes = classesQuery.data?.data ?? [];
  const sessions = sessionsQuery.data?.data ?? [];

  const currentSession = useMemo(
    () => sessions.find((session) => session.isCurrent === true),
    [sessions],
  );
  const nextSession = useMemo(() => {
    if (!currentSession) return undefined;
    return [...sessions]
      .filter((session) => session.id !== currentSession.id)
      .filter((session) => !session.startDate || !currentSession.startDate || session.startDate > currentSession.startDate)
      .sort((a, b) => (a.startDate ?? '').localeCompare(b.startDate ?? ''))[0];
  }, [sessions, currentSession]);

  const sourceClass = classes.find((item) => String(item.id) === fromClassId);
  const enrollmentsQuery = useSearchEnrollments({
    page: 1, limit: 200,
    classId: fromClassId ? Number(fromClassId) : undefined,
    sessionId: currentSession?.id,
  }, Boolean(fromClassId && currentSession?.id));
  const students = useMemo(() => {
    const all = enrollmentsQuery.data?.data ?? [];
    return all.filter((item) => !search || `${item.studentName ?? ''} ${item.studentNo ?? ''}`.toLowerCase().includes(search.toLowerCase()));
  }, [enrollmentsQuery.data, search]);

  const nextClass = useMemo(() => {
    if (!sourceClass?.level) return undefined;
    const nextLevel = LEVEL_ORDER[LEVEL_ORDER.indexOf(sourceClass.level) + 1];
    if (!nextLevel) return undefined;
    const candidates = classes.filter((item) => item.level === nextLevel);
    if (!candidates.length) return undefined;
    return candidates.find((item) => (item.arm ?? '') === (sourceClass.arm ?? '')) ?? candidates[0];
  }, [sourceClass, classes]);

  const promote = useEnrollmentPromote();
  const allStudentIds = students.map((student) => student.studentId).filter((id): id is number => typeof id === 'number');
  const selectedSet = new Set(selectedIds);
  const visibleIds = students.map((student) => student.studentId).filter((id): id is number => typeof id === 'number');
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedSet.has(id));
  const promotedStudents = students.filter((student) => typeof student.studentId === 'number' && selectedSet.has(student.studentId));
  const repeatingStudents = students.filter((student) => typeof student.studentId === 'number' && !selectedSet.has(student.studentId));

  const toggleAll = () => {
    setSelectedIds((current) => allVisibleSelected
      ? current.filter((id) => !visibleIds.includes(id))
      : [...new Set([...current, ...visibleIds])]);
  };
  const toggleStudent = (id?: number) => {
    if (typeof id !== 'number') return;
    setSelectedIds((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  };

  const handleSubmit = async () => {
    setError('');
    if (!currentSession?.id || !nextSession?.id) {
      setError('A current session and a configured next academic session are required.');
      return;
    }
    if (!sourceClass?.id || !students.length) {
      setError('Select a class with enrolled students.');
      return;
    }
    if (promotedStudents.length && !nextClass?.id) {
      setError(`No next class is configured for ${sourceClass.name ?? 'this class'}. Configure the next level before promoting students.`);
      return;
    }
    if (!showReview) {
      setShowReview(true);
      return;
    }

    const batches = new Map<number, number[]>();
    const addToBatch = (classId: number, studentId: number) => {
      batches.set(classId, [...(batches.get(classId) ?? []), studentId]);
    };
    promotedStudents.forEach((student) => addToBatch(nextClass!.id!, student.studentId!));
    repeatingStudents.forEach((student) => addToBatch(sourceClass.id!, student.studentId!));

    setIsSubmitting(true);
    try {
      let totalCreated = 0;
      for (const [toClassId, studentIds] of batches.entries()) {
        const payload: PromoteRequest = {
          fromSessionId: currentSession.id,
          toSessionId: nextSession.id,
          fromClassId: sourceClass.id,
          toClassId,
          studentIds,
        };
        const result = await promote.mutateAsync(payload);
        totalCreated += result.length;
      }
      toast.success(`${totalCreated} student(s) enrolled in ${nextSession.label ?? 'the next session'}: ${promotedStudents.length} promoted, ${repeatingStudents.length} repeating.`);
      onClose();
    } catch (requestError: any) {
      setError(requestError?.response?.data?.message ?? 'Promotion could not be completed. Please check the enrolments and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const sessionUnavailable = sessionsQuery.isLoading || !currentSession || !nextSession;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm" onClick={() => !isSubmitting && onClose()} />
      <div className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div><h3 className="text-[16px] font-bold text-[#14213D]">Student promotion</h3><p className="text-[12px] text-[#8A94A6]">Select students to promote. Everyone left unselected will repeat their current class.</p></div>
          <button onClick={onClose} disabled={isSubmitting} className="rounded-full p-2 text-[#8A94A6] hover:bg-[#E6E9F0]}"><X size={18}/></button>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[#E6E9F0] p-3">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Current session</p>
              <p className="text-[13px] font-semibold text-[#14213D]">{sessionsQuery.isLoading ? 'Loading...' : currentSession?.label ?? 'No current session configured'}</p>
              <p className="mt-1 text-[10px] text-[#8A94A6]">Automatically selected from the session marked current.</p>
            </div>
            <div className="rounded-lg border border-[#E6E9F0] p-3">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">New session</p>
              <p className="text-[13px] font-semibold text-[#14213D]">{sessionsQuery.isLoading ? 'Loading...' : nextSession?.label ?? 'No next session configured'}</p>
              <p className="mt-1 text-[10px] text-[#8A94A6]">Next configured session by start date.</p>
            </div>
          </div>
          {!sessionsQuery.isLoading && !currentSession && <p className="rounded-lg bg-amber-50 p-3 text-[12px] text-amber-800">No session is marked current. Set one under Settings, Academic, then come back.</p>}
          {!sessionsQuery.isLoading && currentSession && !nextSession && <PromoteNextSessionForm currentLabel={currentSession.label} currentStart={currentSession.startDate} currentEnd={currentSession.endDate} />}

          <div className="space-y-2">
            <label className="block text-[11px] font-semibold text-[#5B6475]">Class to process</label>
            <select value={fromClassId} onChange={(event) => { setFromClassId(event.target.value); setSelectedIds([]); setShowReview(false); }} className="w-full rounded-lg border border-[#E6E9F0] bg-white px-3 py-2.5 text-[12px] outline-none focus:border-[#2F5BEA]" disabled={!currentSession}>
              <option value="">Select current class</option>
              {classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
            {sourceClass && <p className="text-[11px] text-[#5B6475]">Suggested next class: <strong>{nextClass?.name ?? (sourceClass.level === 'SS3' ? 'Graduation — handle separately' : 'Not configured')}</strong></p>}
          </div>

          <div className="rounded-lg border border-[#E6E9F0]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E9F0] p-3">
              <div><p className="text-[13px] font-bold text-[#14213D]">Students</p><p className="text-[11px] text-[#8A94A6]">{selectedIds.length} selected to promote · {Math.max(0, allStudentIds.length - selectedIds.length)} will repeat</p></div>
              <div className="relative"><Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]"/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students" className="rounded-lg border border-[#E6E9F0] py-2 pl-8 pr-3 text-[12px] outline-none"/></div>
            </div>
            {!fromClassId ? <p className="p-5 text-center text-[12px] text-[#8A94A6]">Select a class to load its students.</p>
              : enrollmentsQuery.isLoading ? <p className="p-5 text-center text-[12px] text-[#8A94A6]">Loading enrolled students...</p>
              : students.length ? <>
                <label className="flex cursor-pointer items-center gap-3 border-b border-[#F0F2F5] bg-[#F8F9FA] px-4 py-2.5 text-[12px] font-semibold text-[#14213D]"><input type="checkbox" checked={allVisibleSelected} onChange={toggleAll}/> Select all visible students</label>
                <div className="max-h-56 divide-y divide-[#F0F2F5] overflow-y-auto">{students.map((student) => {
                  const checked = typeof student.studentId === 'number' && selectedSet.has(student.studentId);
                  return <label key={student.id} className="flex cursor-pointer items-center gap-3 px-4 py-2.5 hover:bg-[#F8F9FA]"><input type="checkbox" checked={checked} onChange={() => toggleStudent(student.studentId)}/><span className="min-w-0 flex-1"><span className="block text-[12px] font-semibold text-[#14213D]">{student.studentName ?? 'Unknown student'}</span><span className="text-[11px] text-[#8A94A6]">{student.studentNo ?? 'No admission number'}</span></span><span className="text-[11px] text-[#5B6475]">{checked ? `→ ${nextClass?.name ?? 'Next class'}` : `Repeat ${sourceClass?.name ?? ''}`}</span></label>;
                })}</div>
              </> : <p className="p-5 text-center text-[12px] text-[#8A94A6]">No students found in this class and session.</p>}
          </div>

          {showReview && <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
            <div className="mb-3 flex items-center gap-2"><AlertTriangle size={17} className="text-amber-700"/><h4 className="text-[13px] font-bold text-[#14213D]">Review before submitting</h4></div>
            <div className="mb-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white p-3"><p className="text-[22px] font-extrabold text-emerald-700">{promotedStudents.length}</p><p className="text-[11px] text-[#5B6475]">Will be promoted to {nextClass?.name ?? 'next class'}</p></div>
              <div className="rounded-lg bg-white p-3"><p className="text-[22px] font-extrabold text-amber-700">{repeatingStudents.length}</p><p className="text-[11px] text-[#5B6475]">Will repeat {sourceClass?.name}</p></div>
            </div>
            <p className="mb-2 text-[11px] font-bold text-[#14213D]">Students repeating this class</p>
            {repeatingStudents.length ? <ul className="max-h-32 space-y-1 overflow-y-auto text-[11px] text-[#5B6475]">{repeatingStudents.map((student) => <li key={student.id}>{student.studentName ?? 'Unknown student'}{student.studentNo ? ` · ${student.studentNo}` : ''}</li>)}</ul> : <p className="text-[11px] text-emerald-700"><CheckCircle2 className="mr-1 inline" size={13}/>No students are repeating.</p>}
            <p className="mt-3 text-[10px] text-[#8A94A6]">All students listed will receive a new enrolment in {nextSession?.label}. Existing enrolment and academic history will remain unchanged.</p>
          </div>}
          {error && <p className="rounded-lg bg-red-50 p-3 text-[12px] font-medium text-red-700">{error}</p>}
        </div>

        <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button onClick={onClose} type="button" disabled={isSubmitting} className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475]">Cancel</button>
          {showReview && <button onClick={() => setShowReview(false)} type="button" disabled={isSubmitting} className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475]">Back to selection</button>}
          <button onClick={handleSubmit} type="button" disabled={isSubmitting || sessionUnavailable || !fromClassId || !students.length || (selectedIds.length > 0 && !nextClass)} className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white disabled:opacity-60">{isSubmitting ? <><Loader2 size={14} className="animate-spin"/>Submitting...</> : showReview ? <><CheckCircle2 size={14}/>Confirm promotion</> : <><ArrowUpCircle size={14}/>Review promotion</>}</button>
        </div>
      </div>
    </div>
  );
}
