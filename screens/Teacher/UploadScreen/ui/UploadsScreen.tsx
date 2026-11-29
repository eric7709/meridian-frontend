'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import UploadsHeader from './UploadsHeader';
import UploadsFilters from './UploadsFilters';
import UploadsTable from './UploadsTable';
import UploadsPagination from './UploadsPagination';

export default function UploadsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current values from URL
  const searchQuery = searchParams.get('q') || '';
  const sessionFilter = searchParams.get('session') || 'All Sessions';
  const subjectFilter = searchParams.get('subject') || 'All Subjects';
  const statusFilter = searchParams.get('status') || 'All Statuses';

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
        
        <UploadsHeader />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <UploadsFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            sessionFilter={sessionFilter}
            onSessionChange={(val) => updateQueryParams('session', val)}
            subjectFilter={subjectFilter}
            onSubjectChange={(val) => updateQueryParams('subject', val)}
            statusFilter={statusFilter}
            onStatusChange={(val) => updateQueryParams('status', val)}
          />
          
          <UploadsTable />
          
          <UploadsPagination />
        </div>

      </div>
    </div>
  );
}