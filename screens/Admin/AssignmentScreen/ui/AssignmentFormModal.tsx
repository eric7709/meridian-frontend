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

type Payload = {
  teacherId: number;
  subjectId: number;
  classId: number;
  sessionId: number;
};

type ManyPayload = {
  teacherIds: number[];
  subjectId: number;
  classId: number;
  sessionId: number;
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

  // Form state
  const [teacherId, setTeacherId] = useState('');
  const [teacherIds, setTeacherIds] = useState<string[]>([]);
  const [subjectId, setSubjectId] = useState('');
  const [classId, setClassId] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [error, setError] = useState('');

  // Option sources
  const teachers = useSearchStaff({ staffRole: 'TEACHER', ...LIST_PARAMS });
  const subjects = useSearchSubjects(LIST_PARAMS);
  const classes = useSearchClassRooms(LIST_PARAMS);
  const sessions = useSearchAcademicSessions(LIST_PARAMS);

  // Existing assignments for the chosen subject + class + session
  const existing = useSearchTeachingAssignments({
    subjectId: toId(subjectId),
    classRoomId: toId(classId),
    sessionId: toId(sessionId),
    ...LIST_PARAMS,
  });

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
    () => toOptions(classes.data?.data, (x) => x.name, 'Class'),
    [classes.data],
  );
  const sessionOptions = useMemo(
    () => toOptions(sessions.data?.data, (x) => x.label, 'Session'),
    [sessions.data],
  );

  const multiSelectOptions = useMemo(
    () => teacherOptions.map((o) => ({ ...o, assigned: alreadyAssigned.has(o.value) })),
    [teacherOptions, alreadyAssigned],
  );

  const loading =
    teachers.isLoading || subjects.isLoading || classes.isLoading || sessions.isLoading;

  // Reset the form whenever a different assignment is opened
  useEffect(() => {
    setTeacherId(assignment?.teacherId ? String(assignment.teacherId) : '');
    setSubjectId(assignment?.subjectId ? String(assignment.subjectId) : '');
    setClassId(assignment?.classId ? String(assignment.classId) : '');
    setSessionId(assignment?.sessionId ? String(assignment.sessionId) : '');
    setTeacherIds([]);
    setError('');
  }, [assignment]);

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
    if (missingTeacher || !subjectId || !classId || !sessionId) {
      setError(
        isEdit
          ? 'Select a teacher, subject, class and academic session.'
          : 'Select at least one teacher, a subject, a class and an academic session.',
      );
      return;
    }

    const base = {
      subjectId: Number(subjectId),
      classId: Number(classId),
      sessionId: Number(sessionId),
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

          <SearchableSelect
            label="Subject"
            icon={<BookOpen size={12} />}
            options={subjectOptions}
            value={subjectId}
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
            onChange={setClassId}
            placeholder="Select class"
            searchPlaceholder="Search classes…"
            required
          />

          <SearchableSelect
            label="Academic session"
            icon={<CalendarDays size={12} />}
            options={sessionOptions}
            value={sessionId}
            onChange={setSessionId}
            placeholder="Select session"
            searchPlaceholder="Search sessions…"
            required
          />

          {isEdit ? (
            <SearchableSelect
              label="Teacher"
              icon={<User size={12} />}
              options={teacherOptions}
              value={teacherId}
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