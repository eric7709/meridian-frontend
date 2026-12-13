'use client';

import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { X, Save, User, BookOpen, GraduationCap, CalendarDays } from 'lucide-react';

import { getErrorMessage } from '@/shared/utils/apiError';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { useSearchStaff } from '@/features/staff/hooks';
import { useSearchSubjects } from '@/features/subject/hooks';
import { useSearchClassRooms } from '@/features/classroom/hooks';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks';
import { useSearchTeachingAssignments } from '@/features/teachingAssignment/hooks';
import type { TeachingAssignmentResponse } from '@/features/teachingAssignment/types';
import TeacherMultiSelect from './TeacherMultiSelect';
import { useBranchChoice } from '@/features/branch';

type Payload = {
  teacherId: number;
  subjectId: number;
  classId: number;
  sessionId: number;
  branchId?: number;
};

type ManyPayload = {
  teacherIds: number[];
  subjectId: number;
  classId: number;
  sessionId: number;
  branchId?: number;
};

type Props = {
  assignment?: TeachingAssignmentResponse | null;
  onClose: () => void;
  onSave: (payload: Payload) => Promise<void>;
  onSaveMany: (payload: ManyPayload) => Promise<void>;
  busy?: boolean;
};

type Option = { value: string; label: string };

const LIST_PARAMS = { page: 1, limit: 100 } as const;

const toId = (value: string) => (value ? Number(value) : undefined);

const formatClassName = (name?: string | null) => {
  if (!name) return 'Class';
  return name.replace(/^(.+?\d)\s*([A-Za-z]+)$/, '$1 $2');
};

function toOptions<T extends { id?: number | null }>(
  items: T[] | undefined,
  getLabel: (item: T) => string | null | undefined,
  fallbackPrefix: string,
): Option[] {
  return (items ?? [])
    .filter((item) => item.id)
    .map((item) => ({
      value: String(item.id),
      label: getLabel(item) || `${fallbackPrefix} ${item.id}`,
    }));
}

export default function AssignmentFormModal({
  assignment,
  onClose,
  onSave,
  onSaveMany,
  busy = false,
}: Props) {
  const isEdit = Boolean(assignment);
  const branchChoice = useBranchChoice();

  // Form state
  const [teacherId, setTeacherId] = useState('');
  const [teacherIds, setTeacherIds] = useState<string[]>([]);
  const [subjectId, setSubjectId] = useState('');
  const [classId, setClassId] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [branchId, setBranchId] = useState('');
  const [error, setError] = useState('');

  // Option sources
  const selectedBranchId = isEdit
    ? (assignment?.branchId ?? (branchChoice.branchId ? Number(branchChoice.branchId) : undefined))
    : (branchId ? Number(branchId) : undefined);
  const branchScope = branchChoice.isSuperAdmin
    ? { branchId: selectedBranchId ?? null, enabled: Boolean(selectedBranchId) }
    : { branchId: branchChoice.branchId || null, enabled: Boolean(branchChoice.branchId) };
  const teachers = useSearchStaff({ staffRole: 'TEACHER', ...LIST_PARAMS }, branchScope);
  const subjects = useSearchSubjects(LIST_PARAMS);
  const classes = useSearchClassRooms(LIST_PARAMS, branchScope);
  const sessions = useSearchAcademicSessions(LIST_PARAMS);
  const currentSessionQuery = useSearchAcademicSessions({ isCurrent: true, page: 1, limit: 1 });

  // Existing assignments for the chosen subject + class + session
  const existing = useSearchTeachingAssignments({
    subjectId: toId(subjectId),
    classRoomId: toId(classId),
    sessionId: toId(sessionId),
    ...LIST_PARAMS,
  }, branchScope);

  const alreadyAssigned = useMemo(() => {
    if (!subjectId || !classId || !sessionId) return new Set<string>();
    return new Set((existing.data?.data ?? []).map((a) => String(a.teacherId)));
  }, [subjectId, classId, sessionId, existing.data]);

  const teacherOptions = useMemo(
    () => toOptions(teachers.data?.data, (x) => x.userFullName || x.staffNo, 'Staff'),
    [teachers.data],
  );
  const subjectOptions = useMemo(
    () => toOptions(subjects.data?.data, (x) => x.name || x.code, 'Subject'),
    [subjects.data],
  );
  const classOptions = useMemo(
    () => toOptions(classes.data?.data, (x) => formatClassName(x.classKey || x.name), 'Class'),
    [classes.data],
  );
  const multiSelectOptions = useMemo(
    () => teacherOptions.map((o) => ({ ...o, assigned: alreadyAssigned.has(o.value) })),
    [teacherOptions, alreadyAssigned],
  );

  const loading =
    teachers.isLoading || subjects.isLoading || classes.isLoading || sessions.isLoading || currentSessionQuery.isLoading;

  // Fill the form from the assignment being edited (runs only when a different one is opened,
  // so background refetches never wipe what the admin is typing).
  useEffect(() => {
    setTeacherId(assignment?.teacherId ? String(assignment.teacherId) : '');
    setSubjectId(assignment?.subjectId ? String(assignment.subjectId) : '');
    setClassId(assignment?.classId ? String(assignment.classId) : '');
    setBranchId(assignment?.branchId ? String(assignment.branchId) : (branchChoice.branchId || ''));
    if (assignment?.sessionId) setSessionId(String(assignment.sessionId));
    setTeacherIds([]);
    setError('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignment]);

  // New assignments default to the academic session marked current; editing keeps its own session.
  useEffect(() => {
    if (assignment?.sessionId) return;
    const currentSession = currentSessionQuery.data?.data?.find((item) => item.isCurrent)
      ?? sessions.data?.data?.find((item) => item.isCurrent);
    if (currentSession?.id) setSessionId(String(currentSession.id));
  }, [assignment, currentSessionQuery.data, sessions.data]);

  // Keep the branch in step with the top-bar choice for new assignments.
  useEffect(() => {
    if (!assignment) setBranchId(branchChoice.branchId || '');
  }, [assignment, branchChoice.branchId]);

  // Drop any picked teacher who turns out to already have this subject/class/session
  useEffect(() => {
    setTeacherIds((ids) => {
      const next = ids.filter((id) => !alreadyAssigned.has(id));
      return next.length === ids.length ? ids : next;
    });
  }, [alreadyAssigned]);

  const submitLabel = busy
    ? 'Saving…'
    : isEdit
      ? 'Save changes'
      : teacherIds.length > 1
        ? `Assign ${teacherIds.length} teachers`
        : 'Create assignment';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const missingTeacher = isEdit ? !teacherId : teacherIds.length === 0;
    if (missingTeacher || !subjectId || !classId || !sessionId || (!isEdit && branchChoice.isSuperAdmin && !branchId)) {
      setError(
        isEdit
          ? 'Select a teacher, subject and class. Ensure a current session is available.'
          : 'Select a branch, at least one teacher, a subject and a class. Ensure a current session is available.',
      );
      return;
    }

    const base = {
      subjectId: Number(subjectId),
      classId: Number(classId),
      sessionId: Number(sessionId),
      ...(isEdit ? {} : { branchId: Number(branchId || branchChoice.branchId) }),
    };

    try {
      setError('');
      if (isEdit) {
        await onSave({ teacherId: Number(teacherId), ...base });
      } else {
        await onSaveMany({ teacherIds: teacherIds.map(Number), ...base });
      }
    } catch (err) {
      setError(getErrorMessage(err, 'Could not save assignment.'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-[#14213D]/40"
        onClick={onClose}
      />

      <div className="relative flex h-[70vh] max-h-[70vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl" style={{ display: 'flex', flexDirection: 'column', height: '70vh', maxHeight: '70vh', overflow: 'hidden' }}>
        <div className="z-30 flex shrink-0 items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-4" style={{ flexShrink: 0 }}>
          <div>
            <h3 className="text-base font-bold text-[#14213D]">
              {isEdit ? 'Edit Assignment' : 'Assign Teacher'}
            </h3>
            <p className="text-xs text-[#8A94A6]">
              Choose the subject, class and session, then tick every teacher who takes it.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded-full p-2 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col overflow-hidden" style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', minHeight: 0, overflow: 'hidden' }}>
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden overscroll-contain p-5" style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }}>
          {loading && <p className="text-xs text-slate-500">Loading available records…</p>}

          {branchChoice.isSuperAdmin && (
            <p className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-2 text-xs text-[#5B6475]">Branch context: <strong className="text-[#14213D]">{isEdit ? `Branch #${assignment?.branchId ?? '—'}` : 'Selected in the top navigation'}</strong>. Assignments are saved to this branch.</p>
          )}
          <SearchableSelect
            label="Subject"
            icon={<BookOpen size={12} />}
            options={subjectOptions}
            value={subjectId}
            selectedText={assignment?.subjectName}
            onChange={setSubjectId}
            placeholder="Select subject"
            searchPlaceholder="Search subjects…"
            required
          />

          <SearchableSelect
            label="Class"
            icon={<GraduationCap size={12} />}
            options={classOptions}
            value={classId}
            selectedText={assignment?.className ? formatClassName(assignment.className) : undefined}
            onChange={setClassId}
            placeholder="Select class"
            searchPlaceholder="Search classes…"
            required
          />

          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FA] p-3">
            <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold text-[#5B6475]">
              <CalendarDays size={13} /> Academic session
            </div>
            <p className="text-sm font-semibold text-[#14213D]">
              {sessions.data?.data?.find((item) => String(item.id) === sessionId)?.label
                || (isEdit ? `Original session #${assignment?.sessionId ?? ''}` : currentSessionQuery.data?.data?.find((item) => item.isCurrent)?.label || 'Loading current session…')}
            </p>
            <p className="mt-1 text-[10px] text-[#8A94A6]">
              {isEdit ? 'The assignment keeps its original academic session.' : 'New assignments automatically use the current academic session.'}
            </p>
          </div>

          {isEdit ? (
            <SearchableSelect
              label="Teacher"
              icon={<User size={12} />}
              options={teacherOptions}
              value={teacherId}
              selectedText={assignment?.teacherName}
              onChange={setTeacherId}
              placeholder="Select teacher"
              searchPlaceholder="Search teachers…"
              required
            />
          ) : (
            <>
              <TeacherMultiSelect
                options={multiSelectOptions}
                selected={teacherIds}
                onChange={setTeacherIds}
              />
              <p className="-mt-2 text-[11px] text-[#8A94A6]">
                Several teachers can take the same subject in the same class. Pick the subject,
                class and session first to see who already has it.
              </p>
            </>
          )}

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-2 text-xs text-red-700">
              {error}
            </p>
          )}

          </div>
          <div className="z-20 flex shrink-0 justify-end gap-2 border-t border-[#E6E9F0] bg-white px-5 py-3" style={{ flexShrink: 0 }}>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy || loading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              <Save size={14} />
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}