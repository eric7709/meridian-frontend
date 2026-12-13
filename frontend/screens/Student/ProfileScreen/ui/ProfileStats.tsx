import { Award, BookOpen, CalendarClock, TrendingUp } from 'lucide-react';
import type { StudentResults, StudentResponse } from '@/features/student/types';
import { ageFrom, ordinal } from './profileUtils';

interface Props {
  student: StudentResponse;
  results?: StudentResults;
  loading: boolean;
}

/** Four numbers a student cares about at a glance. */
export default function ProfileStats({ student, results, loading }: Props) {
  const terms = results?.terms ?? [];
  const latest = terms.find((t) => t.term === results?.term) ?? terms[terms.length - 1];
  const age = ageFrom(student.dob);
  const stats = [
    {
      label: 'Current average',
      value: results?.average == null ? '—' : `${Number(results.average).toFixed(1)}%`,
      note: results?.sessionLabel ? `${results.sessionLabel} session` : 'Current session',
      icon: TrendingUp, tone: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Class position',
      value: latest?.classPosition ? ordinal(latest.classPosition) : '—',
      note: latest?.classSize ? `out of ${latest.classSize} students` : 'Not published yet',
      icon: Award, tone: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Subjects this term',
      value: latest?.subjects?.length ? String(latest.subjects.length) : '—',
      note: latest?.subjects?.length ? 'with published scores' : 'No scores published',
      icon: BookOpen, tone: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Age',
      value: age == null ? '—' : String(age),
      note: student.admissionYear ? `In school since ${student.admissionYear}` : 'Years',
      icon: CalendarClock, tone: 'bg-purple-50 text-purple-600',
    },
  ];
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-[#5B6475]">{s.label}</p>
            <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.tone}`}><s.icon size={15} /></span>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#14213D]">{loading ? <span className="inline-block h-7 w-16 animate-pulse rounded bg-[#F0F2F5]" /> : s.value}</p>
          <p className="mt-1 text-[11px] font-medium text-[#8A94A6]">{s.note}</p>
        </div>
      ))}
    </div>
  );
}
