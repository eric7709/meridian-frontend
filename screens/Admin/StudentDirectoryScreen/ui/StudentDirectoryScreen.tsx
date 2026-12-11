'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import StudentDirectoryHeader from './StudentDirectoryHeader';
import StudentDirectoryFilters from './StudentDirectoryFilters';
import StudentDirectoryTable from './StudentDirectoryTable';
import StudentDirectoryPagination from './StudentDirectoryPagination'
import { useSearchStudents } from '@/features/student/hooks/useSearchStudents';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';

export default function StudentDirectoryScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();


  // Read current values directly from the URL
  const searchQuery = searchParams.get('q') || '';
  const classFilter = searchParams.get('class') || 'All Classes';
  const statusFilter = searchParams.get('status') || 'All Statuses';
  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || 10;
  const sortBy = searchParams.get('sort') || 'studentNo';
  const sortDirection = searchParams.get('order') || 'asc';
  const classes = useSearchClassRooms({ page: 1, limit: 100 });
  const selectedClass = classes.data?.data.find((item) => item.name === classFilter);
  const students = useSearchStudents({
    search: searchQuery || undefined,
    currentClassId: selectedClass?.id,
    status: statusFilter === 'All Statuses' ? undefined : statusFilter.toUpperCase() as 'ACTIVE' | 'SUSPENDED' | 'GRADUATED',
    page, limit, sortBy, sortDirection,
  });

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
          total={students.data?.total}
          onAddClick={() => router.push('/admin/students/register')}
        />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <StudentDirectoryFilters
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            statusFilter={statusFilter}
            onStatusChange={(val) => updateQueryParams('status', val)}
            classes={classes.data?.data ?? []}
          />
          
          <StudentDirectoryTable students={students.data?.data ?? []} isLoading={students.isPending} isError={students.isError} />
          
          <StudentDirectoryPagination totalStudents={students.data?.total ?? 0} />
        </div>

      </div>

    </div>
  );
}
