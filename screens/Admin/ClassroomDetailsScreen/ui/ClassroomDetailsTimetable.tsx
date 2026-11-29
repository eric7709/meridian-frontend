// screens/Admin/ClassroomDetailsScreen/ui/ClassroomDetailsTimetable.tsx
'use client';

import { TIMETABLE } from '../utils/constants';

export default function ClassroomDetailsTimetable() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Weekly timetable</h2>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">
            First Term · 2026/27 · variable periods per day
          </p>
        </div>
        <button className="rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
          Full timetable
        </button>
      </div>

      {/* Day rows — each day handles its own period count */}
      <div className="divide-y divide-[#F0F2F5]">
        {TIMETABLE.map((dayRow) => (
          <div key={dayRow.day} className="flex flex-col gap-3 p-4 sm:flex-row">
            {/* Day label */}
            <div className="flex shrink-0 items-center gap-2 sm:w-20 sm:flex-col sm:items-start sm:justify-center">
              <span className="text-[13px] font-bold text-[#14213D]">{dayRow.day}</span>
              <span className="rounded-full bg-[#F4F6FB] px-2 py-0.5 text-[10px] font-bold text-[#5B6475]">
                {dayRow.periods.filter((p) => !p.isBreak).length} periods
              </span>
            </div>

            {/* Periods — wraps automatically, any count */}
            <div className="flex flex-1 flex-wrap gap-2">
              {dayRow.periods.map((p) =>
                p.isBreak ? (
                  <div
                    key={`${dayRow.day}-${p.period}`}
                    className="flex min-w-[88px] flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-[#E6E9F0] bg-[#F8F9FA] px-2 py-2 text-center"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
                      Break
                    </span>
                    <span className="mt-0.5 text-[10px] text-[#8A94A6]">
                      {p.startTime} – {p.endTime}
                    </span>
                  </div>
                ) : (
                  <div
                    key={`${dayRow.day}-${p.period}`}
                    className="group flex min-w-[120px] flex-1 flex-col rounded-lg border border-[#E6E9F0] bg-white px-2.5 py-2 shadow-sm transition hover:border-[#2F5BEA]/40 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
                        P{p.period}
                      </span>
                      <span className="text-[10px] font-semibold text-[#8A94A6]">
                        {p.startTime}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] font-bold leading-tight text-[#14213D]">
                      {p.subject}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold text-[#2F5BEA]">
                      {p.teacher}
                    </p>
                    {p.room && (
                      <p className="mt-0.5 text-[10px] text-[#8A94A6]">{p.room}</p>
                    )}
                  </div>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}