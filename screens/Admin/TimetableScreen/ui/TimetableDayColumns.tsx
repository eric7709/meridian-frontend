  'use client';

  import { DayOfWeek, TimetableSlotResponse } from '@/features';
  import { Plus } from 'lucide-react';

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
  }

  export default function TimetableDayColumns({
    slots,
    onAddSlot,
    onEditSlot,
  }: TimetableDayColumnsProps) {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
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
                      onClick={() => onEditSlot(slot)}
                      className="group w-full rounded-lg border border-[#E6E9F0] bg-white p-2.5 text-left shadow-sm transition hover:border-[#2F5BEA]/40 hover:shadow-md"
                    >
                      <p className="text-[11px] font-bold text-[#2F5BEA]">
                        {slot.startTime} – {slot.endTime}
                      </p>
                      <p className="mt-1 text-[12px] font-bold text-[#14213D]">
                        {slot.subjectName}
                      </p>
                      <p className="text-[10px] font-semibold text-[#5B6475]">
                        {slot.teacherName}
                      </p>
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
                  onClick={() => onAddSlot(day)}
                  className="flex w-full items-center justify-center gap-1 rounded-md bg-[#2F5BEA] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#2348c5]"
                >
                  <Plus size={12} />
                  Add Slot
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }