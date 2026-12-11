import { Building2, CalendarDays, GraduationCap, Users } from 'lucide-react';
import type { DashboardStats } from '@/features/dashboard/types';

interface Props {
  stats?: DashboardStats;
  termLabel: string;
  loading: boolean;
}

/** The school at a glance, drawn from the same numbers as the dashboard. */
export default function AdminOverviewStats({ stats, termLabel, loading }: Props) {
  const items = [
    { label: 'Students', value: stats?.students.total, note: stats ? `${stats.students.newInCurrentSession} new this session` : '', icon: GraduationCap, tone: 'bg-blue-50 text-blue-600' },
    { label: 'Staff', value: stats?.staff.total, note: stats ? `${stats.staff.onLeave} on leave today` : '', icon: Users, tone: 'bg-purple-50 text-purple-600' },
    { label: 'Classes', value: stats?.classes.total, note: stats ? (stats.classes.withoutFormTeacher ? `${stats.classes.withoutFormTeacher} without a form teacher` : 'All have form teachers') : '', icon: Building2, tone: 'bg-emerald-50 text-emerald-600' },
    { label: 'Current term', value: termLabel, note: 'Active now', icon: CalendarDays, tone: 'bg-amber-50 text-amber-600', text: true },
  ];
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>
      {items.map((s) => (
        <div key={s.label} className="rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-[#5B6475]">{s.label}</p>
            <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.tone}`}><s.icon size={15} /></span>
          </div>
          <p className={`mt-2 font-extrabold text-[#14213D] ${s.text ? 'text-lg' : 'text-2xl'}`}>
            {loading ? <span className="inline-block h-7 w-16 animate-pulse rounded bg-[#F0F2F5]" /> : (s.value ?? '—')}
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#8A94A6]">{s.note}</p>
        </div>
      ))}
    </div>
  );
}
