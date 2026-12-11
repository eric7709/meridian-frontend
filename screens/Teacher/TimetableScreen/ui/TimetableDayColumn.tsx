import { Clock, MapPin } from 'lucide-react';
import type { TimetableSlotResponse } from '@/features/timetableSlot';
import { hhmm } from '../../shared/utils/format';

interface TimetableDayColumnProps {
  label: string;
  slots: TimetableSlotResponse[];
  isToday: boolean;
}

export default function TimetableDayColumn({ label, slots, isToday }: TimetableDayColumnProps) {
  return (
    <section
      aria-label={`${label} lessons`}
      className={`overflow-hidden rounded-xl border bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)] ${
        isToday ? 'border-[#2F5BEA]/40 ring-1 ring-[#2F5BEA]/15' : 'border-[#E6E9F0]'
      }`}
    >
      <div
        className={`flex items-center justify-between border-b px-4 py-3 ${
          isToday ? 'border-[#2F5BEA]/20 bg-[#F0F4FF]' : 'border-[#E6E9F0] bg-[#F8F9FA]'
        }`}
      >
        <h2 className="text-[13px] font-bold text-[#14213D]">{label}</h2>
        {isToday ? (
          <span className="rounded-full bg-[#2F5BEA] px-2 py-0.5 text-[10px] font-bold text-white">Today</span>
        ) : (
          <span className="text-[11px] font-medium text-[#8A94A6]">
            {slots.length} {slots.length === 1 ? 'lesson' : 'lessons'}
          </span>
        )}
      </div>

      <div className="space-y-2 p-3">
        {slots.length === 0 ? (
          <p className="py-6 text-center text-[11px] text-[#8A94A6]">No lessons</p>
        ) : (
          slots.map((slot) => (
            <div
              key={slot.id}
              className="rounded-lg border border-[#E6E9F0] border-l-[3px] border-l-[#2F5BEA] bg-[#F8F9FA] p-3"
            >
              <p className="text-[13px] font-semibold text-[#14213D]">{slot.subjectName}</p>
              <p className="text-[11px] text-[#5B6475]">{slot.className}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#8A94A6]">
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} aria-hidden="true" />
                  {hhmm(slot.startTime)}–{hhmm(slot.endTime)}
                </span>
                {slot.room && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={11} aria-hidden="true" />
                    {slot.room}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
