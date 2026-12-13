'use client';

import { Award, BookOpen, TrendingUp, CalendarCheck } from 'lucide-react';
import { usePortalResults } from '@/features/portal/hooks/usePortalResults';
import { usePortalAttendance } from '@/features/portal/hooks/usePortalAttendance';

const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;

export default function DashboardStats() {
  const results = usePortalResults();
  const attendance = usePortalAttendance();
  const term = results.data?.terms?.[0];
  const attendancePercentage = attendance.data?.rows?.[0]?.percentage;
  const position = term?.classPosition;

  const stats = [
    { title: 'Current average', value: term?.average != null ? `${term.average}%` : '—', sub: `${results.data?.sessionLabel ?? 'Current session'}${term?.term ? ` · ${term.term}` : ''}`, icon: TrendingUp, accent: '#2F5BEA', tint: '#EEF2FF' },
    { title: 'Class position', value: position ? ordinal(position) : '—', sub: term?.classSize ? `Out of ${term.classSize} students` : 'Current term', icon: Award, accent: '#8E44AD', tint: '#F5EEFB' },
    { title: 'Subjects offered', value: term?.subjects?.length?.toString() ?? '—', sub: 'Published results', icon: BookOpen, accent: '#16A34A', tint: '#E8F7EE' },
    { title: 'Attendance', value: attendancePercentage != null ? `${attendancePercentage}%` : '—', sub: 'This term', icon: CalendarCheck, accent: '#F59E0B', tint: '#FFF6E0' },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="relative overflow-hidden rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.045)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
        >
          <div className="absolute left-0 top-0 h-full" style={{ width: 4, background: stat.accent }} />
          <div className="flex items-center gap-3">
            <div className="flex shrink-0 items-center justify-center rounded-xl" style={{ width: 42, height: 42, background: stat.tint, color: stat.accent }}>
              <stat.icon size={18} />
            </div>
            <p className="text-[12px] font-semibold text-[#5B6475]">{stat.title}</p>
          </div>
          <p className="mt-4 text-[30px] font-extrabold leading-none tracking-tight text-[#14213D]">{stat.value}</p>
          <p className="mt-2 text-[11px] font-medium text-[#8A94A6]">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}
