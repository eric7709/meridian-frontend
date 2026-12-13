'use client';

import { Clock } from 'lucide-react';
import { usePortalMe } from '@/features/portal/hooks/usePortalMe';
import { useTimetableSlotForClass } from '@/features/timetableSlot/hooks/useTimetableSlotForClass';

export default function DashboardSchedule() {
  const { data: student } = usePortalMe();
  const { data, isPending, isError } = useTimetableSlotForClass(student?.currentClassId);
  const today = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date()).toUpperCase();
  const schedule = (data ?? []).filter((slot) => slot.dayOfWeek === today).sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? ''));

  return (
    <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Today&apos;s classes</h2>
        <span className="rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#2F5BEA]">{new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date())}</span>
      </div>
      {isPending ? <p className="text-sm text-slate-500">Loading timetable…</p>
        : isError ? <p role="alert" className="text-sm text-red-600">Today&apos;s timetable could not be loaded.</p>
        : schedule.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#F8F9FA] py-8 text-center">
            <Clock size={22} className="text-[#A0A8B6]" />
            <p className="mt-2 text-sm font-semibold text-[#5B6475]">No classes today</p>
            <p className="text-[11px] text-[#8A94A6]">Enjoy the free time.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {schedule.map((item) => (
              <div key={item.id} className="flex gap-3 rounded-xl border border-[#EEF1F6] bg-[#FAFBFD] p-3">
                <div className="shrink-0 rounded-lg bg-[#EEF2FF] px-2.5 py-1.5 text-center" style={{ minWidth: 74 }}>
                  <p className="text-[11px] font-bold text-[#2F5BEA]">{item.startTime}</p>
                  <p className="text-[10px] text-[#8A94A6]">{item.endTime}</p>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#14213D]">{item.subjectName ?? 'Class'}</p>
                  <p className="truncate text-[11px] text-[#8A94A6]">{item.teacherName ?? ''}{item.room ? ` · ${item.room}` : ''}</p>
                </div>
              </div>
            ))}
          </div>
        )}
    </div>
  );
}
