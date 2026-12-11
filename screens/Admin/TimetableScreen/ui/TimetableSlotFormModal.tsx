'use client';

import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath, toQueryParams } from '@/features/common/utils';
import { getErrorMessage } from '@/shared/utils/apiError';
import { X, Save, BookOpen, ShieldCheck, AlertTriangle } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import type { DayOfWeek, SlotAvailabilityResponse, TimetableSlotResponse } from '@/features/timetableSlot/types';
import type { TeachingAssignmentResponse } from '@/features/teachingAssignment/types';

const DAY_LABELS: Record<DayOfWeek, string> = {
  MONDAY: 'Monday', TUESDAY: 'Tuesday', WEDNESDAY: 'Wednesday',
  THURSDAY: 'Thursday', FRIDAY: 'Friday',
};

type SavePayload = { assignmentId: number; termId: number; dayOfWeek: DayOfWeek; startTime: string; endTime: string; room?: string; replaceConflict?: boolean };

export default function TimetableSlotFormModal({
  slot, preselectedDay, termId, selectedClassName, assignments, busy, onSave, onClose,
}: {
  slot?: TimetableSlotResponse | null;
  preselectedDay?: DayOfWeek | null;
  termId: number;
  selectedClassName: string;
  assignments: TeachingAssignmentResponse[];
  busy: boolean;
  onSave: (payload: SavePayload) => Promise<void>;
  onClose: () => void;
}) {
  const day = slot?.dayOfWeek ?? preselectedDay ?? 'MONDAY';
  const [assignmentId, setAssignmentId] = useState(slot?.assignmentId ? String(slot.assignmentId) : '');
  const [startTime, setStartTime] = useState(slot?.startTime || '08:00');
  const [endTime, setEndTime] = useState(slot?.endTime || '09:00');
  const [room, setRoom] = useState(slot?.room || '');
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(false);

  const validTime = Boolean(startTime && endTime && startTime < endTime);

  // every teacher can be picked; only the chosen assignment is checked
  const availability = useQuery({
    queryKey: ['timetable', 'availability', assignmentId, termId, day, startTime, endTime, room, slot?.id],
    enabled: Boolean(assignmentId) && validTime,
    staleTime: 0,
    queryFn: async (): Promise<SlotAvailabilityResponse> => {
      const { data } = await axiosInstance.get<SlotAvailabilityResponse>(apiPath('/timetable/availability'), {
        params: toQueryParams({ assignmentId: Number(assignmentId), termId, dayOfWeek: day, startTime, endTime, excludeSlotId: slot?.id }),
      });
      return data;
    },
  });

  const options = useMemo(() => assignments.filter((a) => a.id).map((a) => ({
    value: String(a.id),
    label: `${a.subjectName || 'Subject'} · ${a.teacherName || 'Teacher'}`,
  })), [assignments]);

  useEffect(() => { setError(''); setConfirming(false); }, [assignmentId, startTime, endTime]);

  const result = availability.data;
  const checking = Boolean(assignmentId) && validTime && (availability.isPending || availability.isFetching);
  const blocked = result?.available === false;
  const conflicts = result?.teacherConflicts ?? [];
  const hasConflict = !blocked && conflicts.length > 0;

  const save = async (replaceConflict: boolean) => {
    try {
      await onSave({ assignmentId: Number(assignmentId), termId, dayOfWeek: day, startTime, endTime, room: room.trim() || undefined, replaceConflict: replaceConflict || undefined });
    } catch (err) {
      setConfirming(false);
      setError(getErrorMessage(err, 'Could not save timetable slot.'));
    }
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!assignmentId || !validTime) { setError('Select an assignment and enter a valid time range.'); return; }
    if (checking || !result) { setError('Wait until availability has been checked.'); return; }
    if (blocked) { setError(result.reason || 'This class or room is already booked at that time.'); return; }
    if (hasConflict && !confirming) { setConfirming(true); return; } // ask first
    await save(hasConflict);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button aria-label="Close modal" className="absolute inset-0 bg-[#14213D]/40" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-visible rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between rounded-t-2xl bg-[#F8F9FA] p-5">
          <div>
            <h3 className="text-base font-bold text-[#14213D]">{slot ? 'Edit Slot' : 'Add Slot'}</h3>
            <p className="text-xs text-[#8A94A6]">{DAY_LABELS[day]} · {selectedClassName}</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-[#8A94A6] hover:bg-[#E6E9F0]"><X size={18} /></button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-5">
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold text-[#14213D]">Start time
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required className="mt-1 h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-sm outline-none focus:border-[#2F5BEA]" />
            </label>
            <label className="text-xs font-semibold text-[#14213D]">End time
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} required className="mt-1 h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-sm outline-none focus:border-[#2F5BEA]" />
            </label>
          </div>

          <SearchableSelect
            label="Assigned subject / teacher"
            icon={<BookOpen size={12} />}
            options={options}
            value={assignmentId}
            onChange={setAssignmentId}
            placeholder="Select assignment"
            searchPlaceholder="Search assignments…"
            required
            error={!options.length ? 'No teaching assignments exist for this class and session yet.' : undefined}
          />

          {assignmentId && validTime && (
            <div className={`flex items-start gap-2 rounded-lg p-3 text-xs ${checking ? 'bg-[#F8F9FA] text-[#5B6475]' : blocked ? 'bg-red-50 text-red-700' : hasConflict ? 'bg-amber-50 text-amber-800' : result?.available ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
              {checking || (result?.available && !hasConflict) ? <ShieldCheck size={15} className="mt-0.5 shrink-0" /> : <AlertTriangle size={15} className="mt-0.5 shrink-0" />}
              <span>
                {checking ? 'Checking the class and teacher…'
                  : blocked ? result?.reason
                  : hasConflict ? conflicts.map((c) => `${c.teacherName} is already teaching ${c.subjectName} in ${c.className} on ${DAY_LABELS[c.dayOfWeek]}, ${c.startTime}–${c.endTime}.`).join(' ')
                  : result?.available ? 'The class and teacher are free for this period.'
                  : availability.isError ? 'Could not verify availability. Try again before saving.' : ''}
              </span>
            </div>
          )}

          <label className="block text-xs font-semibold text-[#14213D]">Room (optional)
            <input value={room} onChange={(e) => setRoom(e.target.value)} placeholder="e.g. Science Lab" className="mt-1 h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-sm outline-none focus:border-[#2F5BEA]" />
          </label>

          {error && <p role="alert" className="rounded-lg bg-red-50 p-2 text-xs text-red-700">{error}</p>}

          {confirming && hasConflict && (
            <div role="alertdialog" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              <p className="font-semibold">Continue and replace the other lesson?</p>
              <p className="mt-1">
                {conflicts.map((c) => `${c.className} (${c.subjectName}, ${c.startTime}–${c.endTime})`).join(', ')} will be removed from the timetable, and this lesson will be created in its place.
              </p>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4">
            <button type="button" onClick={confirming ? () => setConfirming(false) : onClose} className="rounded-lg bg-[#F3F5F9] px-4 py-2 text-xs font-semibold text-[#5B6475]">{confirming ? 'No, go back' : 'Cancel'}</button>
            <button type="submit" disabled={busy || !options.length || !validTime || !assignmentId || checking || blocked} className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50">
              <Save size={14} />{busy ? 'Saving…' : checking ? 'Checking…' : confirming ? 'Yes, replace and save' : 'Save slot'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
