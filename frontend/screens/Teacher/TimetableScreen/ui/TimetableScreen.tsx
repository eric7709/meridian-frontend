'use client';

import { useEffect, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { useTimetableSlotWeek } from '@/features/timetableSlot';
import type { TimetableSlotResponse } from '@/features/timetableSlot';
import { PanelState } from '../../shared/ui/Panel';
import { DAYS, lessonDay } from '../../shared/utils/format';
import TimetableHeader from './TimetableHeader';
import TimetableDayColumn from './TimetableDayColumn';

const byStart = (a: TimetableSlotResponse, b: TimetableSlotResponse) =>
  (a.startTime ?? '').localeCompare(b.startTime ?? '');

export default function TimetableScreen() {
  const week = useTimetableSlotWeek();
  const slots = week.data ?? [];

  // Resolved after mount so server and client markup agree.
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const day = lessonDay(new Date());
    setToday(day.isToday ? day.key : null);
  }, []);

  return (
    <div className="min-h-full space-y-4 font-sans text-slate-800">
      <TimetableHeader lessons={week.data ? slots.length : undefined} />

      {week.isPending ? (
        <div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5"
          aria-busy="true"
          aria-label="Loading timetable"
        >
          {DAYS.map(({ key }) => (
            <div key={key} className="h-56 animate-pulse rounded-xl border border-[#E6E9F0] bg-white" />
          ))}
        </div>
      ) : week.isError ? (
        <div className="rounded-xl border border-[#E6E9F0] bg-white">
          <PanelState kind="error" title="Could not load your timetable" message="Refresh the page to try again." />
        </div>
      ) : slots.length === 0 ? (
        <div className="rounded-xl border border-[#E6E9F0] bg-white">
          <PanelState
            kind="empty"
            icon={CalendarDays}
            title="No lessons scheduled"
            message="Nothing has been timetabled for you this term."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {DAYS.map(({ key, label }) => (
            <TimetableDayColumn
              key={key}
              label={label}
              isToday={today === key}
              slots={slots.filter((s) => s.dayOfWeek === key).sort(byStart)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
