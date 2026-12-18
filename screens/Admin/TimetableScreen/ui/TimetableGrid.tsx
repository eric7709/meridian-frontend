'use client';

import { DayOfWeek, TimetableSlotResponse } from '@/features';
import { useMemo } from 'react';
import { hhmm } from '@/features/timetableSlot/utils';

const DAYS: DayOfWeek[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];

const DAY_LABELS: Record<DayOfWeek, string> = {
  MONDAY: 'Monday',
  TUESDAY: 'Tuesday',
  WEDNESDAY: 'Wednesday',
  THURSDAY: 'Thursday',
  FRIDAY: 'Friday',
};

interface TimetableGridProps {
  slots: TimetableSlotResponse[];
  selectedClassName: string;
  onEditSlot: (slot: TimetableSlotResponse) => void;
  onEmptyCellClick: (day: DayOfWeek, timeRange: string) => void;
}

export default function TimetableGrid({
  slots,
  selectedClassName,
  onEditSlot,
  onEmptyCellClick,
}: TimetableGridProps) {
  const timeSlots = useMemo(() => {
    const unique = new Set<string>();
    slots.forEach((s) => unique.add(`${s.startTime}-${s.endTime}`));
    return Array.from(unique).sort();
  }, [slots]);

  const lookup = useMemo(() => {
    const map = new Map<string, TimetableSlotResponse>();
    slots.forEach((s) => {
      map.set(`${s.dayOfWeek}|${s.startTime}-${s.endTime}`, s);
    });
    return map;
  }, [slots]);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-200">
        <div className="grid grid-cols-[120px_repeat(5,1fr)] border-b border-[#E6E9F0] bg-[#F8F9FA]">
          <div className="p-3 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            Time
          </div>
          {DAYS.map((day) => (
            <div
              key={day}
              className="border-l border-[#E6E9F0] p-3 text-center text-[12px] font-bold text-[#5B6475]"
            >
              {DAY_LABELS[day]}
            </div>
          ))}
        </div>

        {timeSlots.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[14px] font-semibold text-[#14213D]">
              No slots scheduled yet for {selectedClassName}
            </p>
            <p className="mt-1 text-[12px] text-[#8A94A6]">
              Click &ldquo;Add Slot&rdquo; to start building the timetable.
            </p>
          </div>
        ) : (
          timeSlots.map((timeRange) => (
            <div
              key={timeRange}
              className="grid grid-cols-[120px_repeat(5,1fr)] border-b border-[#E6E9F0] last:border-b-0"
            >
              <div className="flex items-center justify-center p-2 text-[11px] font-bold text-[#8A94A6]">
                {timeRange.split('-').map(hhmm).join(' – ')}
              </div>

              {DAYS.map((day) => {
                const slot = lookup.get(`${day}|${timeRange}`);
                return (
                  <div
                    key={day}
                    className="min-h-17.5 border-l border-[#E6E9F0] p-2"
                  >
                    {slot ? (
                      <button
                        onClick={() => onEditSlot(slot)}
                        className="w-full rounded-lg border border-[#E6E9F0] bg-white p-2.5 text-left shadow-sm transition hover:border-[#2F5BEA]/40 hover:shadow-md"
                      >
                        <p className="text-[12px] font-bold text-[#14213D]">
                          {slot.subjectName}
                        </p>
                        {(slot.teacherNames?.length ? slot.teacherNames : slot.teacherName ? [slot.teacherName] : []).length > 0 && (
                          <p className="mt-1 text-[10px] text-[#687386]">
                            {(slot.teacherNames?.length ? slot.teacherNames : slot.teacherName ? [slot.teacherName] : []).join(', ')}
                          </p>
                        )}
                        {slot.room && (
                          <p className="mt-1 text-[10px] text-[#8A94A6]">
                            {slot.room}
                          </p>
                        )}
                      </button>
                    ) : (
                      <button
                        onClick={() => onEmptyCellClick(day, timeRange)}
                        className="flex h-full w-full items-center justify-center rounded-md text-[10px] text-[#C9D1E3] transition hover:bg-[#F8F9FA] hover:text-[#2F5BEA]"
                      >
                        + Add
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>
    </div>
  );
}