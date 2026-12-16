
'use client';

import { Calendar, Clock, GraduationCap } from 'lucide-react';
import SearchableSelect, {
  type SelectOption,
} from '@/shared/ui/SearchableSelect';
import type { ClassRoom } from '@/features/timetableSlot/types';
import TeacherFilterSelect from './TeacherFilterSelect';

type Option = {
  value: string;
  label: string;
};

type Props = {
  classes?: ClassRoom[];
  selectedClassId: number;
  onClassChange: (id: number) => void;

  sessions?: Option[];
  selectedSessionId: string;
  onSessionChange: (id: string) => void;

  terms?: Option[];
  selectedTermId: string;
  onTermChange: (id: string) => void;

  /** Whole teachers (every subject they take in this class). */
  teachers?: SelectOption[];
  /** One teacher and one subject, e.g. "Jones Perril - Computer Science". */
  teacherSubjects?: SelectOption[];
  /** "t:<teacherId>", "a:<assignmentId>" or empty for everyone. */
  selectedTeacherId: string;
  onTeacherChange: (id: string) => void;
};

const formatClassName = (name?: string | null) => {
  if (!name) return 'Class';

  return name.replace(/^(.+?\d)\s*([A-Za-z]+)$/, '$1 $2');
};

const selectClassName =
  'h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] font-medium text-[#14213D] shadow-sm outline-none transition focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20 disabled:cursor-not-allowed disabled:bg-[#F5F6F8]';

const labelClassName =
  'mb-1.5 block text-[12px] font-bold text-[#14213D]';

export default function TimetableHeader({
  classes = [],
  selectedClassId,
  onClassChange,
  sessions = [],
  selectedSessionId,
  onSessionChange,
  terms = [],
  selectedTermId,
  onTermChange,
  teachers = [],
  teacherSubjects = [],
  selectedTeacherId,
  onTeacherChange,
}: Props) {
  const classOptions: SelectOption[] = classes.map((item) => ({
    value: String(item.id),
    label: formatClassName(item.name),
  }));

  const activeSession = sessions.find(
    (item) => item.value === selectedSessionId,
  );

  const activeTerm = terms.find(
    (item) => item.value === selectedTermId,
  );

  return (
    <section className="overflow-visible rounded-2xl border border-[#E6E9F0] bg-white shadow-[0_4px_24px_rgba(20,33,61,0.06)]">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[#E6E9F0] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2F5BEA]">
            <Clock size={20} className="text-white" />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#14213D]">
              Timetable Management
            </h1>

            <p className="mt-0.5 text-xs text-[#8A94A6]">
              Organise class schedules across the week
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 self-start rounded-full border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 text-[11px] font-semibold text-[#5B6475] sm:self-auto">
          <Calendar size={12} className="text-[#2F5BEA]" />

          <span>
            {activeSession?.label ?? 'Select session'} ·{' '}
            {activeTerm?.label ?? 'Select term'}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 items-end gap-3 bg-[#FAFBFC] p-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Class */}
        <div className="min-w-0">
          <SearchableSelect
            label="Class"
            icon={<GraduationCap size={12} />}
            options={classOptions}
            value={String(selectedClassId || '')}
            onChange={(value) => onClassChange(Number(value))}
            placeholder="Select class"
            searchPlaceholder="Search classes..."
          />
        </div>

        {/* Academic session */}
        <label className="min-w-0">
          <span className={labelClassName}>Academic session</span>

          <select
            value={selectedSessionId}
            onChange={(event) => onSessionChange(event.target.value)}
            className={selectClassName}
          >
            <option value="">Select session</option>

            {sessions.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        {/* Term */}
        <label className="min-w-0">
          <span className={labelClassName}>Term</span>

          <select
            value={selectedTermId}
            onChange={(event) => onTermChange(event.target.value)}
            className={selectClassName}
          >
            <option value="">Select term</option>

            {terms.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        {/* Teacher: one search dropdown, either a whole teacher or a teacher and subject */}
        <TeacherFilterSelect
          teachers={teachers}
          teacherSubjects={teacherSubjects}
          value={selectedTeacherId}
          onChange={onTeacherChange}
        />
      </div>
    </section>
  );
}
