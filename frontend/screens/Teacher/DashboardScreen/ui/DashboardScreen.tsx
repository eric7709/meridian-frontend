'use client';

import { useEffect, useMemo, useState } from 'react';
import { usePortalSubjects } from '@/features/portal/hooks/usePortalSubjects';
import { usePortalResultSheets } from '@/features/portal/hooks/usePortalResultSheets';
import { useTimetableSlotWeek } from '@/features/timetableSlot/hooks/useTimetableSlotWeek';
import { useAnnouncementFeed } from '@/features/announcement/hooks/useAnnouncementFeed';
import { lessonDay } from '../../shared/utils/format';
import DashboardHeader from './DashboardHeader';
import DashboardStats from './DashboardStats';
import DashboardSchedule from './DashboardSchedule';
import DashboardPending from './DashboardPending';
import DashboardProgress from './DashboardProgress';
import DashboardAnnouncements from './DashboardAnnouncements';

export default function DashboardScreen() {
  const subjects = usePortalSubjects();
  const sheets = usePortalResultSheets({ page: 1, limit: 100, sortBy: 'updatedAt', sortDirection: 'desc' });
  const timetable = useTimetableSlotWeek();
  const announcements = useAnnouncementFeed();

  // Date-dependent values are resolved after mount so server and client markup agree.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const day = useMemo(() => (now ? lessonDay(now) : null), [now]);

  const sheetRows = useMemo(() => sheets.data?.data ?? [], [sheets.data]);
  const needsAttention = useMemo(
    () => sheetRows.filter((s) => s.status === 'DRAFT' || s.status === 'REJECTED'),
    [sheetRows],
  );

  const daySlots = useMemo(
    () =>
      (timetable.data ?? [])
        .filter((slot) => day && slot.dayOfWeek === day.key)
        .sort((a, b) => (a.startTime ?? '').localeCompare(b.startTime ?? '')),
    [timetable.data, day],
  );

  const subjectRows = subjects.data ?? [];
  const studentCount = subjectRows.reduce((sum, s) => sum + (s.studentCount ?? 0), 0);

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-5">
        <DashboardHeader />

        <DashboardStats
          loading={subjects.isLoading || sheets.isLoading || timetable.isLoading || !day}
          subjects={subjectRows.length}
          students={studentCount}
          needsAttention={needsAttention.length}
          lessonsToday={daySlots.length}
          lessonDayLabel={day?.isToday ? 'today' : (day?.label ?? 'today')}
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <DashboardPending
              sheets={needsAttention.slice(0, 5)}
              isLoading={sheets.isLoading}
              isError={sheets.isError}
            />
            <DashboardSchedule
              dayLabel={day?.label ?? ''}
              isToday={day?.isToday ?? true}
              now={now}
              slots={daySlots}
              isLoading={timetable.isLoading || !day}
              isError={timetable.isError}
            />
          </div>

          <div className="space-y-5 lg:col-span-1">
            <DashboardProgress sheets={sheetRows} isLoading={sheets.isLoading} isError={sheets.isError} />
            <DashboardAnnouncements
              items={(announcements.data ?? []).slice(0, 3)}
              isLoading={announcements.isLoading}
              isError={announcements.isError}
            />
          </div>
        </div>
      </div>
    </div>
  );
}