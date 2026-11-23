'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import TeacherStudentsHeader from './TeacherStudentsHeader';
import TeacherStudentsFilters from './TeacherStudentsFilters';
import TeacherStudentsTable from './TeacherStudentsTable';
import TeacherStudentsPagination from './TeacherStudentsPagination';

export default function TeacherStudentsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current values from URL
  const searchQuery = searchParams.get('q') || '';
  const classFilter = searchParams.get('class') || 'All Classes';
  const subjectFilter = searchParams.get('subject') || 'All Subjects';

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
        <TeacherStudentsHeader />
        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <TeacherStudentsFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            subjectFilter={subjectFilter}
            onSubjectChange={(val) => updateQueryParams('subject', val)}
          />
          
          <TeacherStudentsTable />
          
          <TeacherStudentsPagination />
        </div>

      </div>
    </div>
  );
}