'use client';

import { GraduationCap } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { cardStyle } from '../utils/ui';

/** First letter of the first name and of the last name. */
const teacherInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return `${parts[0]?.[0] ?? ''}${parts.length > 1 ? parts[parts.length - 1][0] : ''}`.toUpperCase();
};

type ClassOption = { id?: number; name?: string; level?: string; formTeacherName?: string | null };
type Props = { value?: number; classes: ClassOption[]; isLoading?: boolean; onChange: (id?: number) => void };

/** Same picker as the timetable: every class in one searchable list, one already selected. */
export default function ClassSubjectClassSelector({ value, classes, isLoading, onChange }: Props) {
  const options = classes.filter((c) => c.id != null).map((c) => ({ value: String(c.id), label: c.name ?? `Class ${c.id}` }));
  const active = classes.find((c) => c.id === value);
  return (
    <section style={cardStyle} className="rounded-xl bg-white p-5 shadow-sm">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        {/* Left: who looks after the selected class */}
        <div>
          {active && (
            <div style={cardStyle} className="inline-flex items-center gap-2.5 rounded-xl bg-[#F8F9FA] py-1.5 pl-1.5 pr-4">
              {active.formTeacherName ? (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[12px] font-extrabold text-[#2F5BEA]">{teacherInitials(active.formTeacherName)}</span>
              ) : (
                <span style={{ border: '1px dashed #C9D1E3' }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[13px] font-bold text-[#A0A8B6]">?</span>
              )}
              <div className="leading-tight">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Form teacher</p>
                <p className={`text-[13px] font-bold ${active.formTeacherName ? 'text-[#14213D]' : 'text-[#A0A8B6]'}`}>{active.formTeacherName || 'Not assigned'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right: class picker */}
        <div style={{ flex: '0 1 360px', minWidth: 240, marginLeft: 'auto' }}>
          <SearchableSelect
            label="Class"
            icon={<GraduationCap size={12} className="text-[#2F5BEA]" />}
            options={options}
            value={value ? String(value) : ''}
            onChange={(v) => onChange(v ? Number(v) : undefined)}
            placeholder={isLoading ? 'Loading classes…' : 'Select a class'}
            searchPlaceholder="Search classes…"
          />
        </div>
      </div>
    </section>
  );
}
