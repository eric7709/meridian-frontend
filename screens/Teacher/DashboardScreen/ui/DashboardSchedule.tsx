'use client';

import { CalendarDays, Clock, MapPin } from 'lucide-react';
import type { TimetableSlotResponse } from '@/features/timetableSlot/types';
import Panel, { PanelState } from '../../shared/ui/Panel';
import { hhmm, toMinutes } from '../../shared/utils/format';

interface DashboardScheduleProps {
  dayLabel: string;
  isToday: boolean;
  now: Date | null;
  slots: TimetableSlotResponse[];
  isLoading: boolean;
  isError: boolean;
}

type Phase = 'done' | 'live' | 'next' | 'later';

function phaseOf(slot: TimetableSlotResponse, now: Date | null, nextId?: number): Phase {
  if (!now) return 'later';
  const current = now.getHours() * 60 + now.getMinutes();
  const start = toMinutes(slot.startTime);
  const end = toMinutes(slot.endTime);
  if (start !== null && end !== null) {
    if (current >= end) return 'done';
    if (current >= start) return 'live';
  }
  return slot.id === nextId ? 'next' : 'later';
}

export default function DashboardSchedule({
  dayLabel,
  isToday,
  now,
  slots,
  isLoading,
  isError,
}: DashboardScheduleProps) {
  const currentMinutes = now ? now.getHours() * 60 + now.getMinutes() : null;
  const nextId = isToday
    ? slots.find((s) => {
        const start = toMinutes(s.startTime);
        return start !== null && currentMinutes !== null && start > currentMinutes;
      })?.id
    : undefined;

  return (
    <Panel
      title={isToday ? "Today's lessons" : `${dayLabel}'s lessons`}
      subtitle={isToday ? dayLabel : 'Next school day'}
      icon={CalendarDays}
      action={{ href: '/teacher/timetable', label: 'Full timetable' }}
      flush
    >
      {isLoading ? (
        <PanelState kind="loading" rows={3} />
      ) : isError ? (
        <PanelState kind="error" title="Could not load your timetable" />
      ) : slots.length === 0 ? (
        <PanelState
          kind="empty"
          icon={CalendarDays}
          title="No lessons scheduled"
          message={`Nothing is timetabled for you on ${dayLabel}.`}
        />
      ) : (
        <ol style={{ padding: '0 24px 24px' }}>
          {slots.map((slot, index) => {
            const phase = isToday ? phaseOf(slot, now, nextId) : 'later';
            const last = index === slots.length - 1;
            return (
              <li key={slot.id ?? index} className="relative flex gap-4">
                <div className="flex w-12 shrink-0 flex-col items-end pt-3 text-right">
                  <span className="text-[12px] font-bold text-[#14213D]">{hhmm(slot.startTime)}</span>
                  <span className="text-[10px] font-medium text-[#8A94A6]">{hhmm(slot.endTime)}</span>
                </div>

                <div className="relative flex flex-col items-center">
                  <span
                    className={`z-10 mt-4 h-2.5 w-2.5 rounded-full ring-4 ring-white ${
                      phase === 'live'
                        ? 'bg-[#2F5BEA]'
                        : phase === 'done'
                          ? 'bg-[#C9D1E3]'
                          : 'bg-[#8A94A6]'
                    }`}
                  />
                  {!last && <span className="absolute top-6 h-full w-px bg-[#E6E9F0]" />}
                </div>

                <div
                  className={`mb-3 flex-1 rounded-lg border p-3 ${
                    phase === 'live'
                      ? 'border-[#2F5BEA]/30 bg-[#F0F4FF]'
                      : 'border-[#E6E9F0] bg-[#F8F9FA]'
                  } ${phase === 'done' ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-[#14213D]">
                        {slot.subjectName || 'Subject'}
                      </p>
                      <p className="text-[11px] text-[#5B6475]">{slot.className || 'Class'}</p>
                    </div>
                    {phase === 'live' && (
                      <span className="shrink-0 rounded-full bg-[#2F5BEA] px-2 py-0.5 text-[10px] font-bold text-white">
                        In progress
                      </span>
                    )}
                    {phase === 'next' && (
                      <span className="shrink-0 rounded-full bg-[#FFF8E1] px-2 py-0.5 text-[10px] font-bold text-[#F57F17]">
                        Up next
                      </span>
                    )}
                  </div>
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
              </li>
            );
          })}
        </ol>
      )}
    </Panel>
  );
}
