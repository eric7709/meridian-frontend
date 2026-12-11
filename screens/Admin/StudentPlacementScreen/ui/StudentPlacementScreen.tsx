'use client';

import { useMemo, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import StudentPlacementHeader from './StudentPlacementHeader';
import StudentPlacementFilters from './StudentPlacementFilters';
import StudentPlacementTable from './StudentPlacementTable';
import StudentPlacementPagination from './StudentPlacementPagination';
import StudentPlacementForm from './StudentPlacementForm';
import StudentPlacementPromoteModal from './StudentPlacementPromoteModal';
import { useSearchEnrollments } from '@/features/enrollment/hooks/useSearchEnrollments';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';

const PAGE_SIZE = 10;

export default function StudentPlacementScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') ?? '';
  const sessionFilter = searchParams.get('session') ?? '';
  const classFilter = searchParams.get('class') ?? '';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPromoteOpen, setIsPromoteOpen] = useState(false);

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value.startsWith('All ')) params.delete(key);
    else params.set(key, value);
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const enrollments = useSearchEnrollments({
    search: searchQuery || undefined,
    sessionId: sessionFilter ? Number(sessionFilter) : undefined,
    classId: classFilter ? Number(classFilter) : undefined,
    page,
    limit: PAGE_SIZE,
    sortBy: 'enrolledOn',
    sortDirection: 'desc',
  });
  const classes = useSearchClassRooms({ page: 1, limit: 200 });
  const sessions = useSearchAcademicSessions({ page: 1, limit: 100 });

  const placements = useMemo(() => enrollments.data?.data ?? [], [enrollments.data]);
  const sessionOptions = (sessions.data?.data ?? []).map((session) => ({
    value: String(session.id), label: session.label ?? `Session ${session.id}`,
  }));
  const classOptions = (classes.data?.data ?? []).map((classRoom) => ({
    value: String(classRoom.id), label: classRoom.name ?? `Class ${classRoom.id}`,
  }));

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <StudentPlacementHeader onAddClick={() => setIsFormOpen((open) => !open)} onPromoteClick={() => setIsPromoteOpen(true)} />
        {isFormOpen && <StudentPlacementForm onClose={() => setIsFormOpen(false)} />}
        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <StudentPlacementFilters
            searchQuery={searchQuery}
            onSearchChange={(value) => updateQueryParams('q', value)}
            sessionFilter={sessionFilter}
            onSessionChange={(value) => updateQueryParams('session', value)}
            classFilter={classFilter}
            onClassChange={(value) => updateQueryParams('class', value)}
            sessionOptions={sessionOptions}
            classOptions={classOptions}
          />
          {enrollments.isLoading ? (
            <div className="p-12 text-center text-[12px] text-[#8A94A6]">Loading student placements...</div>
          ) : enrollments.isError ? (
            <div className="p-12 text-center text-[12px] text-red-600">Could not load placements. Please refresh and try again.</div>
          ) : (
            <StudentPlacementTable placements={placements} />
          )}
          <StudentPlacementPagination totalItems={enrollments.data?.total ?? 0} pageSize={PAGE_SIZE} />
        </div>
      </div>
      {isPromoteOpen && <StudentPlacementPromoteModal onClose={() => setIsPromoteOpen(false)} />}
    </div>
  );
}
