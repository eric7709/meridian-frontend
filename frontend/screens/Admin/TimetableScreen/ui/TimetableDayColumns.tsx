  'use client';

  import { DayOfWeek, TimetableSlotResponse } from '@/features';
  import { Plus } from 'lucide-react';
  import { hhmm } from '@/features/timetableSlot/utils';

  const DAYS: DayOfWeek[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];

  const DAY_LABELS: Record<DayOfWeek, string> = {
    MONDAY: 'Monday',
    TUESDAY: 'Tuesday',
    WEDNESDAY: 'Wednesday',
    THURSDAY: 'Thursday',
    FRIDAY: 'Friday',
  };

  interface TimetableDayColumnsProps {
    slots: TimetableSlotResponse[];
    onAddSlot: (day: DayOfWeek) => void;
    onEditSlot: (slot: TimetableSlotResponse) => void;
    editable?: boolean;
  }

  export default function TimetableDayColumns({
    slots,
    onAddSlot,
    onEditSlot,
    editable = true,
  }: TimetableDayColumnsProps) {
    return (
      <div className="overflow-x-auto"><div className="grid min-w-[850px] grid-cols-[repeat(5,minmax(0,1fr))] gap-3">
        {DAYS.map((day) => {
          // Filter + sort slots for this day
          const daySlots = slots
            .filter((s) => s.dayOfWeek === day)
            .sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? ''));

          return (
            <div
              key={day}
              className="flex flex-col rounded-xl border border-[#E6E9F0] bg-[#FAFBFC] overflow-hidden"
            >
              {/* Day header */}
              <div className="flex items-center justify-between border-b border-[#E6E9F0] bg-white px-3 py-2.5">
                <h3 className="text-[13px] font-bold text-[#14213D]">
                  {DAY_LABELS[day]}
                </h3>
                <span className="rounded-full bg-[#F4F6FB] px-2 py-0.5 text-[10px] font-bold text-[#5B6475]">
                  {daySlots.length}
                </span>
              </div>

              {/* Slots list */}
              <div className="flex-1 space-y-2 p-2 min-h-75">
                {daySlots.length === 0 ? (
                  <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-[#E6E9F0] text-[11px] text-[#8A94A6]">
                    No slots yet
                  </div>
                ) : (
                  daySlots.map((slot) => (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={!editable}
                      onClick={() => editable && onEditSlot(slot)}
                      className={`group w-full rounded-lg border border-[#E6E9F0] bg-white p-2.5 text-left shadow-sm transition ${editable ? 'hover:border-[#2F5BEA]/40 hover:shadow-md' : 'cursor-default opacity-90'}`}
                    >
                      <p className="text-[11px] font-bold text-[#2F5BEA]">
                        {hhmm(slot.startTime)} – {hhmm(slot.endTime)}
                      </p>
                      <p className="mt-1 break-words text-[12px] font-bold text-[#14213D]">
                        {slot.subjectName}
                      </p>
                      {(slot.teacherNames?.length ? slot.teacherNames : slot.teacherName ? [slot.teacherName] : []).length > 0 && (
                        <p className="mt-1 text-[10px] font-medium text-[#687386]">
                          {(slot.teacherNames?.length ? slot.teacherNames : slot.teacherName ? [slot.teacherName] : []).join(', ')}
                        </p>
                      )}
                      {slot.room && (
                        <p className="mt-0.5 text-[10px] text-[#8A94A6]">
                          📍 {slot.room}
                        </p>
                      )}
                    </button>
                  ))
                )}
              </div>

              {/* Add button */}
              <div className="border-t border-[#E6E9F0] p-2">
                <button
                  type="button"
                  disabled={!editable}
                  onClick={() => editable && onAddSlot(day)}
                  title={!editable ? 'Only the current academic session can be edited.' : undefined}
                  className="flex w-full items-center justify-center gap-1 rounded-md bg-[#2F5BEA] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 disabled:shadow-none"
                >
                  <Plus size={12} />
                  {editable ? 'Add Slot' : 'View only'}
                </button>
              </div>
            </div>
          );
        })}
      </div></div>
    );
  }