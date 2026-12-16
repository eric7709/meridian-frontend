
'use client';

import { useMemo, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

import TimetableHeader from './TimetableHeader';
import TimetableSlotFormModal from './TimetableSlotFormModal';
import TimetableDayColumns from './TimetableDayColumns';

import { useSearchClassRooms } from '@/features/classroom/hooks';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks';
import { useSearchTerms } from '@/features/term/hooks';
import { useSearchTeachingAssignments } from '@/features/teachingAssignment/hooks';
import { useBranchChoice } from '@/features/branch';

import {
  useTimetableSlotForClass,
  useCreateTimetableSlot,
  useUpdateTimetableSlot,
} from '@/features/timetableSlot/hooks';

import type {
  DayOfWeek,
  TimetableSlotResponse,
  ClassRoom,
} from '@/features/timetableSlot/types';

import type { ClassRoomResponse } from '@/features/classroom/types';

type SavePayload = {
  assignmentId: number;
  assignmentIds: number[];
  termId: number;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  room?: string;
  replaceConflict?: boolean;
};

export default function TimetableScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const branch = useBranchChoice();
  const scope = { branchId: branch.branchId || null, enabled: Boolean(branch.branchId) };

  // --------------------------------------------------
  // URL parameters
  // --------------------------------------------------

  // One teacher filter: either a whole teacher ("t:12") or a teacher and subject ("a:55").
  const selectedAssignmentId = params.get('assignmentId') || '';
  const selectedTeacherParam = params.get('teacherId') || '';
  const selectedTeacherFilter = selectedAssignmentId
    ? `a:${selectedAssignmentId}`
    : selectedTeacherParam
      ? `t:${selectedTeacherParam}`
      : '';

  const changeTeacherFilter = (value: string) => {
    const next = new URLSearchParams(params.toString());
    next.delete('assignmentId');
    next.delete('teacherId');
    if (value.startsWith('a:')) next.set('assignmentId', value.slice(2));
    if (value.startsWith('t:')) next.set('teacherId', value.slice(2));
    router.replace(`${pathname}?${next.toString()}`, { scroll: false });
  };

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());

    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }

    router.replace(`${pathname}?${next.toString()}`, {
      scroll: false,
    });
  };

  // --------------------------------------------------
  // Queries
  // --------------------------------------------------

  const classQuery = useSearchClassRooms(
    {
      page: 1,
      limit: 100,
    },
    scope,
  );

  const sessionQuery = useSearchAcademicSessions({
    page: 1,
    limit: 100,
  });

  const termQuery = useSearchTerms({
    page: 1,
    limit: 100,
  });

  const classes = classQuery.data?.data ?? [];
  const sessions = sessionQuery.data?.data ?? [];

  // --------------------------------------------------
  // Selected class and session
  // --------------------------------------------------

  // A class id left in the URL from another branch is ignored, so switching branch never shows a stale class.
  const selectedClassId =
    classes.find((classroom) => classroom.id === Number(params.get('class')))?.id ||
    classes[0]?.id ||
    0;

  const selectedSessionId =
    Number(params.get('sessionId')) ||
    sessions.find((session) => session.isCurrent)?.id ||
    sessions[0]?.id ||
    0;

  const selectedSession = sessions.find(
    (session) => session.id === selectedSessionId,
  );

  const isCurrentSession = Boolean(selectedSession?.isCurrent);

  // --------------------------------------------------
  // Terms
  // --------------------------------------------------

  const terms = (termQuery.data?.data ?? []).filter(
    (term) => term.sessionId === selectedSessionId,
  );

  const selectedTermId =
    Number(params.get('termId')) ||
    terms.find((term) => term.isActive)?.id ||
    terms[0]?.id ||
    0;

  // --------------------------------------------------
  // Teaching assignments
  // --------------------------------------------------

  const assignmentQuery = useSearchTeachingAssignments(
    {
      classRoomId: selectedClassId || undefined,
      sessionId: selectedSessionId || undefined,
      page: 1,
      limit: 100,
    },
    { branchId: scope.branchId, enabled: scope.enabled && Boolean(selectedClassId) },
  );

  const classAssignments = useMemo(
    () => (assignmentQuery.data?.data ?? []).filter((assignment) => assignment.id),
    [assignmentQuery.data?.data],
  );

  // "Jones Perril - Computer Science": one teacher teaching one subject in this class.
  const teacherSubjectOptions = useMemo(
    () =>
      classAssignments
        .map((assignment) => ({
          value: `a:${assignment.id}`,
          label: `${assignment.teacherName || 'Teacher'} - ${assignment.subjectName || 'Subject'}`,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [classAssignments],
  );

  // "Jones Perril": a teacher once, however many subjects they take in this class.
  const teacherOptions = useMemo(() => {
    const byId = new Map<number, string>();
    classAssignments.forEach((assignment) => {
      if (assignment.teacherId != null && !byId.has(assignment.teacherId)) {
        byId.set(assignment.teacherId, assignment.teacherName || 'Teacher');
      }
    });
    return Array.from(byId, ([id, name]) => ({ value: `t:${id}`, label: name })).sort((a, b) =>
      a.label.localeCompare(b.label),
    );
  }, [classAssignments]);

  // --------------------------------------------------
  // Timetable slots
  // --------------------------------------------------

  const slotsQuery = useTimetableSlotForClass(
    selectedClassId || undefined,
    {
      termId: selectedTermId || undefined,
    },
    scope,
  );

  // --------------------------------------------------
  // Mutations
  // --------------------------------------------------

  const create = useCreateTimetableSlot();
  const update = useUpdateTimetableSlot();

  // --------------------------------------------------
  // Modal state
  // --------------------------------------------------

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [editingSlot, setEditingSlot] =
    useState<TimetableSlotResponse | null>(null);

  const [preselectedDay, setPreselectedDay] =
    useState<DayOfWeek | null>(null);

  // --------------------------------------------------
  // Map classroom data
  // --------------------------------------------------

  const mappedClasses: ClassRoom[] = useMemo(
    () =>
      classes
        .filter(
          (
            classroom,
          ): classroom is ClassRoomResponse & {
            id: number;
            name: string;
            level: ClassRoom['level'];
          } =>
            Boolean(
              classroom.id &&
              classroom.name &&
              classroom.level,
            ),
        )
        .map((classroom) => ({
          id: classroom.id,
          createdAt: classroom.createdAt || '',
          updatedAt: classroom.updatedAt || '',
          name: classroom.name,
          level: classroom.level,
          arm: classroom.arm || '',
          formTeacherId: classroom.formTeacherId ?? null,
          sessionId: classroom.sessionId ?? selectedSessionId,
          sessionLabel: classroom.sessionLabel || '',
          formTeacherName: classroom.formTeacherName ?? null,
        })),
    [classes, selectedSessionId],
  );

  // --------------------------------------------------
  // Header options
  // --------------------------------------------------

  const sessionOptions = useMemo(
    () =>
      sessions
        .filter((session) => session.id)
        .map((session) => ({
          value: String(session.id),
          label: session.label || `Session ${session.id}`,
        })),
    [sessions],
  );

  const termOptions = useMemo(
    () =>
      terms
        .filter((term) => term.id)
        .map((term) => ({
          value: String(term.id),
          label:
            term.name === 'FIRST'
              ? 'First Term'
              : term.name === 'SECOND'
                ? 'Second Term'
                : 'Third Term',
        })),
    [terms],
  );

  const selectedClass = mappedClasses.find(
    (classroom) => classroom.id === selectedClassId,
  );

  // --------------------------------------------------
  // Filter timetable slots by assignment
  // --------------------------------------------------

  const slots = useMemo(() => {
    const list = slotsQuery.data ?? [];

    if (!selectedTeacherFilter) {
      return list;
    }

    // Which of this class's assignments the filter allows: one assignment, or every one the teacher has.
    const allowed = new Set<number>(
      selectedTeacherFilter.startsWith('a:')
        ? [Number(selectedTeacherFilter.slice(2))]
        : classAssignments
            .filter((assignment) => assignment.teacherId === Number(selectedTeacherFilter.slice(2)))
            .map((assignment) => assignment.id as number),
    );

    return list.filter((slot) => {
      const assignmentIds = slot.assignmentIds ?? [slot.assignmentId];

      return assignmentIds.some((id) => id != null && allowed.has(id));
    });
  }, [slotsQuery.data, selectedTeacherFilter, classAssignments]);

  // --------------------------------------------------
  // Save timetable slot
  // --------------------------------------------------

  const save = async (payload: SavePayload) => {
    if (editingSlot?.id) {
      await update.mutateAsync({
        id: editingSlot.id,
        payload,
      });
    } else {
      await create.mutateAsync(payload);
    }

    setIsModalOpen(false);
    setEditingSlot(null);
    setPreselectedDay(null);
  };

  // --------------------------------------------------
  // Open create modal
  // --------------------------------------------------

  const handleAddSlot = (day: DayOfWeek) => {
    if (!isCurrentSession) return;

    setEditingSlot(null);
    setPreselectedDay(day);
    setIsModalOpen(true);
  };

  // --------------------------------------------------
  // Open edit modal
  // --------------------------------------------------

  const handleEditSlot = (slot: TimetableSlotResponse) => {
    if (!isCurrentSession) return;

    setEditingSlot(slot);
    setPreselectedDay(null);
    setIsModalOpen(true);
  };

  // --------------------------------------------------
  // Close modal
  // --------------------------------------------------

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSlot(null);
    setPreselectedDay(null);
  };

  // --------------------------------------------------
  // Super Admin must pick a branch before any timetable data or controls are shown
  // --------------------------------------------------

  if (branch.isSuperAdmin && !branch.branchId) {
    return (
      <div className="flex w-full flex-1 flex-col items-center justify-center rounded-2xl border border-[#E6E9F0] bg-white px-6 py-12 text-center shadow-[0_2px_12px_rgba(20,33,61,0.04)]" style={{ minHeight: 'calc(100dvh - 9rem)' }}>
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF2FF] text-[#2F5BEA]">
          <span className="text-2xl font-semibold">↗</span>
        </div>

        <h2 className="text-xl font-bold text-[#14213D]">
          Select a branch to continue
        </h2>

        <p className="mt-3 max-w-lg text-base leading-7 text-[#8A94A6]">
          Choose a branch from the branch selector in the top navigation to
          view and manage its timetable.
        </p>
      </div>
    );
  }

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <div className="min-h-full space-y-4 font-sans text-slate-800">

      {/* Timetable header and filters */}
      <TimetableHeader
        classes={mappedClasses}
        selectedClassId={selectedClassId}
        onClassChange={(id) =>
          updateParam('class', String(id))
        }
        sessions={sessionOptions}
        selectedSessionId={String(selectedSessionId || '')}
        onSessionChange={(value) =>
          updateParam('sessionId', value)
        }
        terms={termOptions}
        selectedTermId={String(selectedTermId || '')}
        onTermChange={(value) =>
          updateParam('termId', value)
        }
        teachers={teacherOptions}
        teacherSubjects={teacherSubjectOptions}
        selectedTeacherId={selectedTeacherFilter}
        onTeacherChange={changeTeacherFilter}
      />

      {/* Query errors */}
      {(slotsQuery.error || assignmentQuery.error) && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700"
        >
          {
            (
              slotsQuery.error ||
              assignmentQuery.error
            )?.message || 'Unable to load timetable data.'
          }
        </div>
      )}

      {/* Timetable content */}
      <div className="rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-sm">

        {/* View-only session warning */}
        {selectedSession && !isCurrentSession && (
          <div
            role="status"
            className="mb-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800"
          >
            <span className="font-semibold">
              View-only session.
            </span>

            <span>
              This is not the current academic session, so its
              timetable cannot be changed.
            </span>
          </div>
        )}

        {/* Loading */}
        {slotsQuery.isLoading ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Loading timetable...
          </p>
        ) : !selectedClassId || !selectedTermId ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Select a class, session and term to view its timetable.
          </p>
        ) : (
          <TimetableDayColumns
            slots={slots}
            editable={isCurrentSession}
            onAddSlot={handleAddSlot}
            onEditSlot={handleEditSlot}
          />
        )}
      </div>

      {/* Create / Edit timetable modal */}
      {isModalOpen && isCurrentSession && (
        <TimetableSlotFormModal
          slot={editingSlot}
          preselectedDay={preselectedDay}
          termId={selectedTermId}
          selectedClassName={selectedClass?.name || 'Selected class'}
          classId={selectedClassId}
          sessionId={selectedSessionId}
          busy={create.isPending || update.isPending}
          onSave={save}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
