'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import ResultsHeader from './ResultsHeader';
import ResultsTabs from './ResultsTabs';
import ResultsFilters from './ResultsFilters';
import ResultsTable from './ResultsTable';
import ResultsPagination from './ResultsPagination';
import { useSearchResultSheets } from '@/features/resultSheet/hooks/useSearchResultSheets';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';

export default function ResultsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current values from URL
  const searchQuery = searchParams.get('q') || '';
  const statusFilter = searchParams.get('status') || 'All Statuses';
  const classFilter = searchParams.get('class') || 'All Classes';
  const sessionFilter = searchParams.get('session') || 'All Sessions';
  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || 10;
  const classes = useSearchClassRooms({ page: 1, limit: 100 });
  const sessions = useSearchAcademicSessions({ page: 1, limit: 100 });
  const resultSheets = useSearchResultSheets({
    search: searchQuery || undefined,
    status: statusFilter === 'All Statuses' ? undefined : statusFilter.toUpperCase() as 'DRAFT' | 'PENDING' | 'APPROVED' | 'REJECTED',
    classId: classes.data?.data.find((item) => item.name === classFilter)?.id,
    sessionId: sessions.data?.data.find((item) => item.label === sessionFilter)?.id,
    page, limit,
    sortBy: searchParams.get('sort') || 'submittedAt',
    sortDirection: searchParams.get('order') || 'desc',
  });

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === '' || value.startsWith('All ')) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    params.set('page', '1'); // Reset to page 1 on filter change
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        <ResultsHeader />
        <ResultsTabs />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <ResultsFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            statusFilter={statusFilter}
            onStatusChange={(val) => updateQueryParams('status', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            sessionFilter={sessionFilter}
            onSessionChange={(val) => updateQueryParams('session', val)}
            classes={classes.data?.data ?? []}
            sessions={sessions.data?.data ?? []}
          />
          
          <ResultsTable results={resultSheets.data?.data ?? []} isLoading={resultSheets.isPending} isError={resultSheets.isError} />
          
          <ResultsPagination totalResults={resultSheets.data?.total ?? 0} />
        </div>

      </div>
    </div>
  );
}
