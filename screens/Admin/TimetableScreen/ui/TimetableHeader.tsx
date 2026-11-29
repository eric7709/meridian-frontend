// screens/Admin/TimetableScreen/ui/TimetableHeader.tsx
'use client';

import { ClassRoom } from '@/features';
import {
  Download,
  GraduationCap,
  Calendar,
  Users,
  ChevronDown,
  Clock,
} from 'lucide-react';
import SearchableSelect, {
  type SelectOption,
} from '@/shared/ui/SearchableSelect';

interface TermOption {
  value: string;
  label: string;
}

interface TimetableHeaderProps {
  classes: ClassRoom[];
  selectedClassId: number;
  onClassChange: (id: number) => void;
  sessions: TermOption[];
  selectedSessionId: string;
  onSessionChange: (id: string) => void;
  terms: TermOption[];
  selectedTermId: string;
  onTermChange: (id: string) => void;
  teachers: SelectOption[];
  selectedTeacherId: string;
  onTeacherChange: (id: string) => void;
}

export default function TimetableHeader({
  classes,
  selectedClassId,
  onClassChange,
  sessions,
  selectedSessionId,
  onSessionChange,
  terms,
  selectedTermId,
  onTermChange,
  teachers,
  selectedTeacherId,
  onTeacherChange,
}: TimetableHeaderProps) {
  const activeSession = sessions.find((s) => s.value === selectedSessionId);
  const activeTerm = terms.find((t) => t.value === selectedTermId);
  const activeClass = classes.find((c) => c.id === selectedClassId);

  // ✅ Always guarantee an "All Teachers" option so "" is selectable
  const teacherOptions: SelectOption[] = [
    { value: '', label: 'All Teachers' },
    ...teachers.filter((t) => t.value !== ''),
  ];

  return (
    <div className="relative overflow-visible rounded-2xl border border-[#E6E9F0] bg-white shadow-[0_4px_24px_rgba(20,33,61,0.06)]">
      {/* ── Top band: title + meta + export ──────────────── */}
      <div className="flex flex-col gap-4 border-b border-[#E6E9F0] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#2F5BEA] to-[#1E3FA8] shadow-sm">
            <Clock size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-[22px] font-extrabold tracking-tight text-[#14213D]">
              Timetable Management
            </h1>
            <p className="mt-0.5 text-[12px] text-[#8A94A6]">
              Organise class schedules across the week
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-full border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 text-[11px] font-semibold text-[#5B6475] md:flex">
            <Calendar size={11} className="text-[#2F5BEA]" />
            {activeSession?.label ?? '—'} · {activeTerm?.label ?? '—'}
          </div>

          <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:border-[#C9D1E3] hover:bg-slate-50">
            <Download size={14} className="text-[#5B6475]" />
            Export
          </button>
        </div>
      </div>

      {/* ── Filter bar: Class · Session · Term · Teacher ─── */}
      <div className="flex flex-wrap items-end gap-x-3 gap-y-3 bg-[#FAFBFC] p-5">
        {/* Class indicator */}
        <div className="hidden items-center gap-2 self-end rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-sm shadow-sm lg:flex">
          <GraduationCap size={16} className="text-[#2F5BEA]" />
          <span className="text-[#8A94A6]">Class</span>
          <span className="font-bold text-[#14213D]">
            {activeClass?.name ?? '—'}
          </span>
        </div>

        {/* Session */}
        <div className="ml-auto min-w-35">
          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            Session
          </label>
          <div className="relative">
            <select
              value={selectedSessionId}
              onChange={(e) => onSessionChange(e.target.value)}
              className="h-9 w-full appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer transition hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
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
        </div>

        {/* Term */}
        <div className="min-w-35">
          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            Term
          </label>
          <div className="relative">
            <select
              value={selectedTermId}
              onChange={(e) => onTermChange(e.target.value)}
              className="h-9 w-full appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer transition hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            >
              {terms.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]"
            />
          </div>
        </div>

        {/* Teacher — searchable, "All Teachers" included */}
        <div className="w-full sm:w-64">
          <SearchableSelect
            label="Teacher"
            icon={<Users size={12} className="text-[#2F5BEA]" />}
            options={teacherOptions}
            value={selectedTeacherId}
            onChange={onTeacherChange}
            placeholder="Select teacher..."
            searchPlaceholder="Search by teacher name..."
          />
        </div>
      </div>

      {/* ── Class tabs ───────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#E6E9F0] px-5 py-3.5">
        <div className="flex flex-wrap gap-1.5">
          {classes.map((cls) => {
            const isActive = selectedClassId === cls.id;
            return (
              <button
                key={cls.id}
                onClick={() => onClassChange(cls.id)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition ${
                  isActive
                    ? 'bg-[#2F5BEA] text-white shadow-sm ring-2 ring-[#2F5BEA]/20'
                    : 'border border-[#E6E9F0] bg-white text-[#5B6475] hover:border-[#2F5BEA]/40 hover:text-[#2F5BEA]'
                }`}
              >
                {cls.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}