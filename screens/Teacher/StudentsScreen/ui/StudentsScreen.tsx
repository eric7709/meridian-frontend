'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import StudentsHeader from './StudentsHeader';
import StudentsFilters from './StudentsFilters';
import StudentsTable from './StudentsTable';
import StudentsPagination from './StudentsPagination';
import { usePortalStudents } from '@/features/portal/hooks/usePortalStudents';
import { usePortalSubjects } from '@/features/portal/hooks/usePortalSubjects';

export default function StudentsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read current values from URL
  const searchQuery = searchParams.get('q') || '';
  const classFilter = searchParams.get('class') || 'All Classes';
  const subjectFilter = searchParams.get('subject') || 'All Subjects';
  const subjects = usePortalSubjects();
  const selectedSubject = subjects.data?.find((item) => item.subjectName === subjectFilter);
  const selectedClass = subjects.data?.find((item) => item.className === classFilter);
  const students = usePortalStudents({
    search: searchQuery || undefined,
    classId: selectedClass?.classId,
    subjectId: selectedSubject?.subjectId,
  });
  const page = Number(searchParams.get('page')) || 1;
  const pageSize = 10;
  const filteredStudents = students.data ?? [];
  const pageStudents = filteredStudents.slice((page - 1) * pageSize, page * pageSize);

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
        <StudentsHeader total={students.data?.length ?? 0} />
        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <StudentsFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            subjectFilter={subjectFilter}
            onSubjectChange={(val) => updateQueryParams('subject', val)}
            classes={[...new Set((students.data ?? []).map((student) => student.className).filter((name): name is string => Boolean(name)))]}
            subjects={[...new Set((subjects.data ?? []).map((item) => item.subjectName).filter((name): name is string => Boolean(name)))]}
          />
          
          <StudentsTable students={pageStudents} isLoading={students.isPending || subjects.isPending} isError={students.isError || subjects.isError} />
          
          <StudentsPagination totalStudents={filteredStudents.length} />
        </div>

      </div>
    </div>
  );
}
