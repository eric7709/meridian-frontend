'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import AdminStudentDirectoryHeader from './AdminStudentDirectoryHeader';
import AdminStudentDirectoryFilters from './AdminStudentDirectoryFilters';
import AdminStudentDirectoryTable from './AdminStudentDirectoryTable';
import AdminStudentDirectoryPagination from './AdminStudentDirectoryPagination';

export default function AdminStudentDirectoryScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Read current values directly from the URL
  const searchQuery = searchParams.get('q') || '';
  const classFilter = searchParams.get('class') || 'All Classes';
  const statusFilter = searchParams.get('status') || 'All Statuses';

  // 2. Helper function to update the URL
  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === '' || value.startsWith('All ')) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    // Reset to page 1 when filters change
    params.set('page', '1');

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        <AdminStudentDirectoryHeader />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <AdminStudentDirectoryFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            statusFilter={statusFilter}
            onStatusChange={(val) => updateQueryParams('status', val)}
          />
          
          <AdminStudentDirectoryTable />
          
          <AdminStudentDirectoryPagination />
        </div>

      </div>
    </div>
  );
}