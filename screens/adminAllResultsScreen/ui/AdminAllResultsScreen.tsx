'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import AdminAllResultsHeader from './AdminAllResultsHeader';
import AdminAllResultsFilters from './AdminAllResultsFilters';
import AdminAllResultsTable from './AdminAllResultsTable';
import AdminAllResultsPagination from './AdminAllResultsPagination';

export default function AdminAllResultsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current values from URL
  const searchQuery = searchParams.get('q') || '';
  const statusFilter = searchParams.get('status') || 'All Statuses';
  const classFilter = searchParams.get('class') || 'All Classes';
  const sessionFilter = searchParams.get('session') || 'All Sessions';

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
        
        <AdminAllResultsHeader />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <AdminAllResultsFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            statusFilter={statusFilter}
            onStatusChange={(val) => updateQueryParams('status', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            sessionFilter={sessionFilter}
            onSessionChange={(val) => updateQueryParams('session', val)}
          />
          
          <AdminAllResultsTable />
          
          <AdminAllResultsPagination />
        </div>

      </div>
    </div>
  );
}