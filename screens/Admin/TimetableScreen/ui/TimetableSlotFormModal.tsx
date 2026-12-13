
'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  X,
  Save,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  Search,
} from 'lucide-react';

import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { getErrorMessage } from '@/shared/utils/apiError';

import type {
  DayOfWeek,
  SlotAvailabilityResponse,
  TimetableSlotResponse,
} from '@/features/timetableSlot/types';

import { useSearchTeachingAssignments } from '@/features/teachingAssignment/hooks';
import { useBranchChoice } from '@/features/branch';
import { hhmm } from '@/features/timetableSlot/utils';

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

type Props = {
  slot?: TimetableSlotResponse | null;
  preselectedDay?: DayOfWeek | null;
  termId: number;
  selectedClassName: string;
  classId: number;
  sessionId: number;
  busy: boolean;
  onSave: (payload: SavePayload) => Promise<void>;
  onClose: () => void;
};

const DAYS: Record<DayOfWeek, string> = {
  MONDAY: 'Monday',
  TUESDAY: 'Tuesday',
  WEDNESDAY: 'Wednesday',
  THURSDAY: 'Thursday',
  FRIDAY: 'Friday',
};

const BORDER = '#E5E7EB';

const inputClass =
  'mt-1 h-10 w-full rounded-lg bg-white px-3 text-sm font-medium text-[#14213D] outline-none transition placeholder:text-gray-400 focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/10';

const labelClass = 'block text-xs font-semibold text-[#14213D]';

export default function TimetableSlotFormModal({
  slot,
  preselectedDay,
  termId,
  selectedClassName,
  classId,
  sessionId,
  busy,
  onSave,
  onClose,
}: Props) {
  const day = slot?.dayOfWeek ?? preselectedDay ?? 'MONDAY';

  const [assignmentIds, setAssignmentIds] = useState<number[]>(
    slot?.assignmentIds?.length
      ? slot.assignmentIds
      : slot?.assignmentId
        ? [slot.assignmentId]
        : [],
  );

  const [search, setSearch] = useState('');
  const [startTime, setStartTime] = useState(hhmm(slot?.startTime) || '08:00');
  const [endTime, setEndTime] = useState(hhmm(slot?.endTime) || '09:00');
  const [room, setRoom] = useState(slot?.room || '');
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(false);

  const branch = useBranchChoice();
  const assignmentsQuery = useSearchTeachingAssignments(
    {
      classRoomId: classId,
      sessionId,
      page: 1,
      limit: 100,
    },
    { branchId: branch.branchId || null, enabled: Boolean(branch.branchId) },
  );

  const options = useMemo(
    () =>
      (assignmentsQuery.data?.data ?? [])
        .filter((item) => item.id)
        .map((item) => ({
          id: item.id!,
          subjectName: item.subjectName || 'Subject',
          label: `${item.teacherName || 'Teacher'} · ${item.subjectName || 'Subject'}`,
        })),
    [assignmentsQuery.data],
  );

  const selectedSubject = options.find((item) =>
    assignmentIds.includes(item.id),
  )?.subjectName;

  const visibleOptions = options.filter((item) => {
    const matchesSubject =
      !selectedSubject || item.subjectName === selectedSubject;

    const matchesSearch =
      !search.trim() ||
      item.label.toLowerCase().includes(search.trim().toLowerCase());

    return matchesSubject && matchesSearch;
  });

  const validTime = Boolean(startTime && endTime && startTime < endTime);

  const availability = useQuery({
    queryKey: [
      'timetable',
      'availability',
      assignmentIds,
      termId,
      day,
      startTime,
      endTime,
      room,
      slot?.id,
    ],
    enabled: assignmentIds.length > 0 && validTime,
    staleTime: 0,
    queryFn: async (): Promise<SlotAvailabilityResponse> => {
      const params = new URLSearchParams();

      assignmentIds.forEach((id) => {
        params.append('assignmentIds', String(id));
      });

      params.set('termId', String(termId));
      params.set('dayOfWeek', day);
      params.set('startTime', startTime);
      params.set('endTime', endTime);

      if (slot?.id) {
        params.set('excludeSlotId', String(slot.id));
      }

      const { data } = await axiosInstance.get<SlotAvailabilityResponse>(
        `${apiPath('/timetable/availability')}?${params.toString()}`,
      );

      return data;
    },
  });

  useEffect(() => {
    setError('');
    setConfirming(false);
  }, [assignmentIds, startTime, endTime]);

  const result = availability.data;
  const checking =
    assignmentIds.length > 0 &&
    validTime &&
    (availability.isPending || availability.isFetching);

  const blocked = result?.available === false;
  const conflicts = result?.teacherConflicts ?? [];
  const hasConflict = !blocked && conflicts.length > 0;

  const toggleAssignment = (id: number) => {
    setAssignmentIds((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    );
  };

  const save = async (replaceConflict: boolean) => {
    try {
      await onSave({
        assignmentId: assignmentIds[0],
        assignmentIds,
        termId,
        dayOfWeek: day,
        startTime,
        endTime,
        room: room.trim() || undefined,
        replaceConflict: replaceConflict || undefined,
      });
    } catch (err) {
      setConfirming(false);
      setError(getErrorMessage(err, 'Could not save timetable slot.'));
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!assignmentIds.length || !validTime) {
      setError('Select at least one teacher and enter a valid time range.');
      return;
    }

    if (checking || !result) {
      setError('Wait until availability has been checked.');
      return;
    }

    if (blocked) {
      setError(result.reason || 'This class or room is already booked.');
      return;
    }

    if (hasConflict && !confirming) {
      setConfirming(true);
      return;
    }

    await save(hasConflict);
  };

  const selectedLabels = assignmentIds
    .map((id) => options.find((item) => item.id === id)?.label)
    .filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#14213D]/40 p-4">
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <div
        className="relative flex max-h-[85vh] w-full max-w-[420px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        style={{ border: `1px solid ${BORDER}` }}
      >
        {/* Header */}
        <div
          className="flex shrink-0 items-center justify-between bg-[#FAFBFC] px-4 py-3"
          style={{ borderBottom: `1px solid ${BORDER}` }}
        >
          <div>
            <h3 className="text-base font-bold text-[#14213D]">
              {slot ? 'Edit Slot' : 'Add Slot'}
            </h3>
            <p className="mt-0.5 text-xs text-[#8A94A6]">
              {DAYS[day]} · {selectedClassName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 text-[#8A94A6] transition hover:bg-gray-100"
          >
            <X size={17} />
          </button>
        </div>

        <form onSubmit={submit} className="min-h-0 space-y-3 overflow-y-auto p-4">
          {/* Time */}
          <div className="grid grid-cols-2 gap-2.5">
            <label className={labelClass}>
              Start time
              <input
                type="time"
                value={startTime}
                onChange={(event) => setStartTime(event.target.value)}
                className={inputClass}
                style={{ border: `1px solid ${BORDER}` }}
                required
              />
            </label>

            <label className={labelClass}>
              End time
              <input
                type="time"
                value={endTime}
                onChange={(event) => setEndTime(event.target.value)}
                className={inputClass}
                style={{ border: `1px solid ${BORDER}` }}
                required
              />
            </label>
          </div>

          {/* Teachers */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#14213D]">
                <BookOpen size={13} />
                Teachers & Subject
                <span className="text-red-500">*</span>
              </label>

              <span className="text-[11px] text-[#8A94A6]">
                {assignmentIds.length} selected
              </span>
            </div>

            {/* Search */}
            <div
              className="mb-2 flex h-10 items-center gap-2 rounded-lg bg-white px-3 focus-within:border-[#2F5BEA] focus-within:ring-2 focus-within:ring-[#2F5BEA]/10"
              style={{ border: `1px solid ${BORDER}` }}
            >
              <Search size={14} className="shrink-0 text-gray-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search teacher or subject..."
                className="h-full w-full border-0 bg-transparent p-0 text-sm text-[#14213D] outline-none ring-0 placeholder:text-gray-400 focus:border-0 focus:ring-0"
              />
            </div>

            {/* Assignment results */}
            <div
              className="max-h-40 overflow-y-auto rounded-lg bg-white"
              style={{ border: `1px solid ${BORDER}` }}
            >
              {assignmentsQuery.isLoading ? (
                <p className="p-4 text-center text-xs text-[#8A94A6]">
                  Loading assignments...
                </p>
              ) : (
                <>
                  {visibleOptions.map((item) => {
                    const selected = assignmentIds.includes(item.id);

                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-xs transition ${
                          selected ? 'bg-[#F3F6FF]' : 'hover:bg-gray-50'
                        }`}
                      >
                        <span className="font-medium text-[#27344D]">
                          {item.label}
                        </span>

                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() => toggleAssignment(item.id)}
                          className="h-4 w-4 shrink-0 cursor-pointer accent-[#2F5BEA]"
                        />
                      </label>
                    );
                  })}

                  {assignmentsQuery.isFetching &&
                    !assignmentsQuery.isLoading && (
                      <p
                        className="p-2 text-center text-[11px] text-[#8A94A6]"
                        style={{ borderTop: `1px solid ${BORDER}` }}
                      >
                        Updating assignments...
                      </p>
                    )}

                  {!assignmentsQuery.isFetching &&
                    visibleOptions.length === 0 && (
                      <p className="p-4 text-center text-xs text-[#8A94A6]">
                        No teacher-subject assignments found.
                      </p>
                    )}
                </>
              )}
            </div>

            {selectedLabels.length > 0 && (
              <p className="mt-2 text-[11px] leading-relaxed text-[#667085]">
                Selected: {selectedLabels.join('; ')}
              </p>
            )}
          </div>

          {selectedSubject && (
            <p className="text-[10px] text-[#98A2B3]">
              Additional teachers are limited to {selectedSubject} for this class.
            </p>
          )}

          {/* Availability */}
          {assignmentIds.length > 0 && validTime && (
            <div
              className={`flex items-start gap-2 rounded-lg p-3 text-xs ${
                checking
                  ? 'bg-gray-50 text-[#5B6475]'
                  : blocked
                    ? 'bg-red-50 text-red-700'
                    : hasConflict
                      ? 'bg-amber-50 text-amber-800'
                      : result?.available
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-50 text-amber-700'
              }`}
            >
              {checking || (result?.available && !hasConflict) ? (
                <ShieldCheck size={15} className="mt-0.5 shrink-0" />
              ) : (
                <AlertTriangle size={15} className="mt-0.5 shrink-0" />
              )}

              <span>
                {checking
                  ? 'Checking class and all selected teachers...'
                  : blocked
                    ? result?.reason
                    : hasConflict
                      ? conflicts
                          .map(
                            (conflict) =>
                              `${conflict.teacherName} is already teaching ${conflict.subjectName} in ${conflict.className} on ${DAYS[conflict.dayOfWeek]}, ${hhmm(conflict.startTime)}–${hhmm(conflict.endTime)}.`,
                          )
                          .join(' ')
                      : result?.available
                        ? 'The class and selected teachers are available for this period.'
                        : availability.isError
                          ? 'Could not verify availability. Try again before saving.'
                          : ''}
              </span>
            </div>
          )}

          {/* Room */}
          <label className={labelClass}>
            Room (optional)
            <input
              value={room}
              onChange={(event) => setRoom(event.target.value)}
              onFocus={(event) => {
                event.currentTarget.style.borderColor = '#2F5BEA';
              }}
              onBlur={(event) => {
                event.currentTarget.style.borderColor = BORDER;
              }}
              placeholder="e.g. Science Lab"
              className={inputClass}
              style={{ border: `1px solid ${BORDER}` }}
            />
          </label>

          {/* Error */}
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-xs text-red-700"
              style={{ border: '1px solid #FECACA' }}
            >
              {error}
            </p>
          )}

          {/* Conflict confirmation */}
          {confirming && hasConflict && (
            <div
              role="alertdialog"
              className="rounded-lg bg-amber-50 p-3 text-xs text-amber-900"
              style={{ border: '1px solid #FDE68A' }}
            >
              <p className="font-semibold">
                Continue and replace the conflicting lesson(s)?
              </p>
              <p className="mt-1">
                {conflicts
                  .map(
                    (conflict) =>
                      `${conflict.className} (${conflict.subjectName}, ${hhmm(conflict.startTime)}–${hhmm(conflict.endTime)})`,
                  )
                  .join(', ')}{' '}
                will be removed.
              </p>
            </div>
          )}

          {/* Footer */}
          <div
            className="flex justify-end gap-2 pt-3"
            style={{ borderTop: `1px solid ${BORDER}` }}
          >
            <button
              type="button"
              onClick={confirming ? () => setConfirming(false) : onClose}
              className="rounded-lg bg-gray-100 px-4 py-2.5 text-xs font-semibold text-[#5B6475] transition hover:bg-gray-200"
            >
              {confirming ? 'No, go back' : 'Cancel'}
            </button>

            <button
              type="submit"
              disabled={
                busy ||
                !assignmentIds.length ||
                !validTime ||
                checking ||
                blocked ||
                assignmentsQuery.isFetching
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#244BD0] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={14} />
              {busy
                ? 'Saving...'
                : checking
                  ? 'Checking...'
                  : confirming
                    ? 'Yes, replace and save'
                    : 'Save slot'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}