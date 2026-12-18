'use client';

import Link from 'next/link';
import { ChevronLeft, Loader2 } from 'lucide-react';
import DepartmentDetailsHeader from './DepartmentDetailsHeader';
import DepartmentDetailsSummary from './DepartmentDetailsSummary';
import DepartmentDetailsSubjects from './DepartmentDetailsSubjects';
import DepartmentDetailsTeachers from './DepartmentDetailsTeachers';
import { useGetDepartment } from '@/features/department';
import { useSearchStaff } from '@/features/staff';
import { useSearchSubjects } from '@/features/subject';

export default function DepartmentDetailsScreen({ departmentId }: { departmentId: number }) {
  const department = useGetDepartment(departmentId);
  const staff = useSearchStaff({ departmentId, page: 1, limit: 100, sortBy: 'staffNo', sortDirection: 'asc' });
  // The subjects endpoint has no department filter, so fetch a generous page and filter here.
  const allSubjects = useSearchSubjects({ page: 1, limit: 200, sortBy: 'name', sortDirection: 'asc' });
  const subjects = (allSubjects.data?.data ?? []).filter((s) => s.departmentId === departmentId);

  const back = (
    <Link
      href="/admin/departments"
      className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#5B6475] hover:text-[#2F5BEA]"
    >
      <ChevronLeft size={14} /> Back to departments
    </Link>
  );

  if (department.isPending) {
    return (
      <div className="flex items-center justify-center gap-2 p-16 text-[13px] text-[#8A94A6]">
        <Loader2 size={16} className="animate-spin" /> Loading department...
      </div>
    );
  }

  if (department.isError || !department.data) {
    return (
      <div className="space-y-3 p-8 text-center">
        <p className="text-[14px] font-semibold text-[#C62828]">Department not found</p>
        {back}
      </div>
    );
  }

  const teachers = staff.data?.data ?? [];

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        {back}

        <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <DepartmentDetailsHeader
            departmentName={department.data.name ?? 'Department'}
            headTeacher={department.data.headStaffName}
          />
        </div>

        <DepartmentDetailsSummary
          staffCount={staff.data?.total ?? teachers.length}
          subjectCount={subjects.length}
          headName={department.data.headStaffName}
        />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <DepartmentDetailsSubjects subjects={subjects} isLoading={allSubjects.isPending} />
          <DepartmentDetailsTeachers teachers={teachers} isLoading={staff.isPending} />
        </div>
      </div>
    </div>
  );
}
