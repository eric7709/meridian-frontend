'use client';

import Link from 'next/link';
import { ChevronLeft, ChevronDown, Download, GraduationCap, Users } from 'lucide-react';

interface SessionOption {
  value: string;
  label: string;
}

interface ClassroomDetailsHeaderProps {
  className: string;
  level: string;
  arm: string;
  formTeacherName: string | null;
  sessions: SessionOption[];
  selectedSessionId: string;
  onSessionChange: (id: string) => void;
  onExport?: () => void;
}

export default function ClassroomDetailsHeader({
  className,
  level,
  arm,
  formTeacherName,
  sessions,
  selectedSessionId,
  onSessionChange,
  onExport,
}: ClassroomDetailsHeaderProps) {
  return (
    <div className="space-y-4">
      <Link
        href="/admin/classrooms"
        className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline"
      >
        <ChevronLeft size={14} />
        Back to classrooms
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#2F5BEA] to-[#1E3FA8] shadow-sm">
            <GraduationCap size={22} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-[26px] font-bold tracking-tight text-[#14213D]">
                {className}
              </h1>
              <span className="rounded-md bg-[#F0F4FF] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">
                {level} · {arm}
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#5B6475]">
              <Users size={12} className="text-[#2F5BEA]" />
              Form Teacher: {formTeacherName ?? 'Unassigned'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative">
            <select
              value={selectedSessionId}
              onChange={(e) => onSessionChange(e.target.value)}
              className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
            >
              {sessions.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]"
            />
          </div>

          <button
            onClick={onExport}
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]"
          >
            <Download size={14} />
            Export Report
          </button>
        </div>
      </div>
    </div>
  );
}
