'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import StudentDirectoryHeader from './StudentDirectoryHeader';
import StudentDirectoryFilters from './StudentDirectoryFilters';
import StudentDirectoryTable from './StudentDirectoryTable';
import StudentDirectoryPagination from './StudentDirectoryPagination'
import AddStudentModal from './AddStudentModal';

export default function StudentDirectoryScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Read current values directly from the URL
  const searchQuery = searchParams.get('q') || '';
  const classFilter = searchParams.get('class') || 'All Classes';
  const statusFilter = searchParams.get('status') || 'All Statuses';

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === '' || value.startsWith('All ')) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        <StudentDirectoryHeader
          onAddClick={() => setIsAddModalOpen(true)}
        />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <StudentDirectoryFilters
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            statusFilter={statusFilter}
            onStatusChange={(val) => updateQueryParams('status', val)}
          />
          
          <StudentDirectoryTable />
          
          <StudentDirectoryPagination />
        </div>

      </div>

      {isAddModalOpen && (
        <AddStudentModal onClose={() => setIsAddModalOpen(false)} />
      )}
    </div>
  );
}