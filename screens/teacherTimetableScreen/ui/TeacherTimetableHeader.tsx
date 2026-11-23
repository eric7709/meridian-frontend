import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';

export default function TeacherTimetableHeader() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
            My Timetable
          </h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Your weekly class schedule for the current term.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {/* Week Navigator */}
          <div className="flex items-center rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-1">
            <button className="flex h-7 w-7 items-center justify-center rounded-md text-[#5B6475] hover:bg-white hover:shadow-sm">
              <ChevronLeft size={14} />
            </button>
            <span className="px-3 text-[12px] font-bold text-[#14213D] flex items-center gap-1.5">
              <CalendarDays size={12} className="text-[#2F5BEA]" />
              Week 5 · 2026/27
            </span>
            <button className="flex h-7 w-7 items-center justify-center rounded-md text-[#5B6475] hover:bg-white hover:shadow-sm">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}