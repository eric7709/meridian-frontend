import { Building2, CalendarDays, GraduationCap, Users } from 'lucide-react';
import type { DashboardStats } from '@/features/dashboard/types';

interface Props { stats?: DashboardStats; termLabel: string; loading: boolean; }

export default function AdminOverviewStats({ stats, termLabel, loading }: Props) {
  const items = [
    { label: 'Students', value: stats?.students.total, note: stats ? `${stats.students.newInCurrentSession} new this session` : 'School enrolment', icon: GraduationCap, tone: 'bg-[#EEF3FF] text-[#2F5BEA]' },
    { label: 'Staff members', value: stats?.staff.total, note: stats ? `${stats.staff.onLeave} on leave today` : 'School workforce', icon: Users, tone: 'bg-[#F4F0FF] text-[#7653C8]' },
    { label: 'Classrooms', value: stats?.classes.total, note: stats ? (stats.classes.withoutFormTeacher ? `${stats.classes.withoutFormTeacher} without a form teacher` : 'All have form teachers') : 'Learning spaces', icon: Building2, tone: 'bg-[#EAF8F1] text-[#16865A]' },
    { label: 'Current term', value: termLabel, note: 'Academic calendar', icon: CalendarDays, tone: 'bg-[#FFF5E8] text-[#C47A18]', text: true },
  ];
  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div><h2 className="text-[13px] font-extrabold text-[#24324B]">School at a glance</h2><p className="mt-0.5 text-[11px] text-[#98A2B3]">A quick overview of your school workspace</p></div>
        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-[#7A8495]" style={{ border: '1px solid #EEF1F5' }}>Live overview</span>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))' }}>
        {items.map((s) => (
          <div key={s.label} className="rounded-xl bg-white p-4 shadow-[0_2px_12px_rgba(20,33,61,0.035)]" style={{ border: '1px solid #EEF1F5' }}>
            <div className="flex items-center justify-between gap-3"><p className="text-[11px] font-semibold text-[#7A8495]">{s.label}</p><span className={`flex h-9 w-9 items-center justify-center rounded-xl ${s.tone}`}><s.icon size={16} /></span></div>
            <p className={`mt-3 font-extrabold tracking-tight text-[#14213D] ${s.text ? 'text-[15px]' : 'text-[25px]'}`}>{loading ? <span className="inline-block h-7 w-16 animate-pulse rounded-md bg-[#EEF1F6]" /> : (s.value ?? '—')}</p>
            <p className="mt-1 text-[10px] font-medium text-[#98A2B3]">{s.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
