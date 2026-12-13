'use client';

import { GraduationCap } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';

type ClassOption = { id?: number; name?: string; level?: string; formTeacherName?: string | null };
type Props = { value?: number; classes: ClassOption[]; isLoading?: boolean; onChange: (id?: number) => void };

/** Same picker as the timetable: every class in one searchable list, one already selected. */
export default function ClassSubjectClassSelector({ value, classes, isLoading, onChange }: Props) {
  const options = classes.filter((c) => c.id != null).map((c) => ({ value: String(c.id), label: c.name ?? `Class ${c.id}` }));
  const active = classes.find((c) => c.id === value);
  return (
    <section className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-wrap items-end gap-4" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 16 }}>
        <div style={{ flex: '1 1 260px', maxWidth: 360 }}>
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
        {active && (
          <div className="flex flex-wrap items-center gap-2 pb-1">
            {active.level && <span className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 text-[12px] font-semibold text-[#14213D]">{active.level}</span>}
            <span className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 text-[12px] font-semibold text-[#5B6475]">
              Form teacher: {active.formTeacherName || 'not assigned'}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
