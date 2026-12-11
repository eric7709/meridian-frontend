import { CalendarDays } from 'lucide-react';
import PageHeader, { CountBadge } from '../../shared/ui/PageHeader';

export default function TimetableHeader({ lessons }: { lessons?: number }) {
  return (
    <PageHeader
      title="My timetable"
      description="Your teaching schedule for the current term."
      badge={
        lessons === undefined ? null : (
          <CountBadge icon={<CalendarDays size={12} aria-hidden="true" />}>
            {lessons} {lessons === 1 ? 'lesson' : 'lessons'} a week
          </CountBadge>
        )
      }
    />
  );
}
