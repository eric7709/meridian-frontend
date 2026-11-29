import { CalendarDays } from 'lucide-react';

interface SubjectsHeaderProps {
  session: string;
}

export default function SubjectsHeader({ session }: SubjectsHeaderProps) {
  return (
    <div className="flex flex-col rounded-xl border border-[#E6E9F0] bg-white px-5 py-4 shadow-[0_2px_12px_rgba(20,33,61,0.05)] sm:flex-row sm:items-center sm:justify-between">
      
      {/* Left: Title & Subtitle */}
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
          My Subjects
        </h1>
        <p className="mt-0.5 text-[13px] text-[#5B6475]">
          Select a subject to enter or update student scores.
        </p>
      </div>

      {/* Right: Session Badge */}
      <div className="mt-3 flex shrink-0 items-center gap-2.5 rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 sm:mt-0">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white text-[#2F5BEA] shadow-sm">
          <CalendarDays size={14} />
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#8E9BB3]">
            Active Session
          </span>
          <span className="text-[13px] font-bold text-[#14213D]">
            {session}
          </span>
        </div>
      </div>

    </div>
  );
}