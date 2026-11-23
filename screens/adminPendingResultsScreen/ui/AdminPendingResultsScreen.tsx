'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import AdminPendingResultsHeader from './AdminPendingResultsHeader';
import AdminPendingResultsFilters from './AdminPendingResultsFilters';
import AdminPendingResultsTable from './AdminPendingResultsTable';
import AdminPendingResultsPagination from './AdminPendingResultsPagination';

export default function AdminPendingResultsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current values from URL
  const searchQuery = searchParams.get('q') || '';
  const sessionFilter = searchParams.get('session') || 'All Sessions';
  const classFilter = searchParams.get('class') || 'All Classes';
  const teacherFilter = searchParams.get('teacher') || 'All Teachers';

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
        
        <AdminPendingResultsHeader />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <AdminPendingResultsFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            sessionFilter={sessionFilter}
            onSessionChange={(val) => updateQueryParams('session', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            teacherFilter={teacherFilter}
            onTeacherChange={(val) => updateQueryParams('teacher', val)}
          />
          
          <AdminPendingResultsTable />
          
          <AdminPendingResultsPagination />
        </div>

      </div>
    </div>
  );
}