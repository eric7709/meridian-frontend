'use client';

import { BookOpen, CalendarClock, ClipboardEdit, Users } from 'lucide-react';
import StatCard from '../../shared/ui/StatCard';

interface DashboardStatsProps {
  loading: boolean;
  subjects: number;
  students: number;
  needsAttention: number;
  lessonsToday: number;
  lessonDayLabel: string;
}

export default function DashboardStats({
  loading,
  subjects,
  students,
  needsAttention,
  lessonsToday,
  lessonDayLabel,
}: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        loading={loading}
        title="Subjects taught"
        value={subjects}
        hint="This session"
        icon={BookOpen}
        tone="blue"
      />
      <StatCard
        loading={loading}
        title="Students"
        value={students.toLocaleString()}
        hint="Across your classes"
        icon={Users}
        tone="purple"
      />
      <StatCard
        loading={loading}
        title="Needs your attention"
        value={needsAttention}
        hint={needsAttention === 0 ? 'Everything is up to date' : 'Drafts or returned sheets'}
        icon={ClipboardEdit}
        tone="amber"
        alert={needsAttention > 0}
      />
      <StatCard
        loading={loading}
        title={`Lessons ${lessonDayLabel}`}
        value={lessonsToday}
        hint={lessonsToday === 0 ? 'No lessons scheduled' : 'On your timetable'}
        icon={CalendarClock}
        tone="emerald"
      />
    </div>
  );
}
