'use client';

import { useState } from 'react';
import { X, Save, Clock, BookOpen } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import type {
  DayOfWeek,
  TimetableSlotResponse,
  TimetableSlotRequest,
} from '@/features/timetableSlot';

const DAY_LABELS: Record<DayOfWeek, string> = {
  MONDAY: 'Monday',
  TUESDAY: 'Tuesday',
  WEDNESDAY: 'Wednesday',
  THURSDAY: 'Thursday',
  FRIDAY: 'Friday',
};

/**
 * Subjects that are ALREADY ASSIGNED to this class.
 * Each option corresponds to a TeachingAssignment for (subject, class, session).
 * The teacher is implicit — the backend resolves it from the assignmentId.
 *
 * In production: GET /api/meridian/teaching-assignments?classId=X&sessionId=Y
 * Then map each result to { value: assignmentId, label: subjectName }
 */
const ASSIGNMENTS_FOR_CLASS = [
  { value: '1', label: 'Mathematics' },
  { value: '2', label: 'Further Mathematics' },
  { value: '3', label: 'English Language' },
  { value: '4', label: 'Physics' },
  { value: '5', label: 'Chemistry' },
];

interface TimetableSlotFormModalProps {
  slot?: TimetableSlotResponse | null;
  preselectedDay?: DayOfWeek | null;
  termId: number;
  selectedClassName: string;
  onClose: () => void;
}

export default function TimetableSlotFormModal({
  slot,
  preselectedDay,
  termId,
  selectedClassName,
  onClose,
}: TimetableSlotFormModalProps) {
  const isEditMode = Boolean(slot);

  // Day is locked to what the user clicked (create) or what the slot already has (edit)
  const day: DayOfWeek = slot?.dayOfWeek ?? preselectedDay ?? 'MONDAY';

  // Pre-select the subject if editing
  const initialAssignmentId = slot?.assignmentId
    ? String(slot.assignmentId)
    : '';

  const [assignmentId, setAssignmentId] = useState(initialAssignmentId);
  const [startTime, setStartTime] = useState(slot?.startTime ?? '08:00');
  const [endTime, setEndTime] = useState(slot?.endTime ?? '09:00');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!assignmentId || !startTime || !endTime) {
      alert('Please fill in all required fields.');
      return;
    }

    if (startTime >= endTime) {
      alert('End time must be after start time.');
      return;
    }

    const payload: TimetableSlotRequest = {
      dayOfWeek: day,
      startTime,
      endTime,
      assignmentId: Number(assignmentId),
      termId,
    };

    console.log(isEditMode ? `Updating slot ${slot?.id}` : 'Creating slot', payload);
    alert(isEditMode ? 'Slot updated!' : 'Slot created!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md overflow-visible rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div>
            <h3 className="text-[16px] font-bold text-[#14213D]">
              {isEditMode ? 'Edit Slot' : 'Add Slot'}
            </h3>
            <p className="text-[12px] text-[#8A94A6]">
              {DAY_LABELS[day]} · {selectedClassName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="space-y-4 p-6">
          {/* Subject (teacher is implicit from the assignment) */}
          <SearchableSelect
            label="Subject"
            icon={<BookOpen size={12} className="text-[#2F5BEA]" />}
            options={ASSIGNMENTS_FOR_CLASS}
            value={assignmentId}
            onChange={setAssignmentId}
            placeholder="Select a subject..."
            searchPlaceholder="Search by subject..."
            required
          />

          {/* Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
                <Clock size={12} className="text-[#2F5BEA]" />
                Start Time <span className="text-[#C62828]">*</span>
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                step={1800}
                className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
                <Clock size={12} className="text-[#2F5BEA]" />
                End Time <span className="text-[#C62828]">*</span>
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                required
                step={1800}
                className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
              />
            </div>
          </div>

          {/* Preview */}
          <div className="rounded-lg bg-[#F8F9FA] border border-[#E6E9F0] px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              Preview
            </p>
            <p className="mt-0.5 text-[12px] font-semibold text-[#14213D]">
              {DAY_LABELS[day]} · {startTime} – {endTime}
            </p>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button
            onClick={onClose}
            type="button"
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm hover:bg-[#2348c5]"
          >
            <Save size={14} />
            {isEditMode ? 'Save Changes' : 'Add Slot'}
          </button>
        </div>
      </div>
    </div>
  );
}