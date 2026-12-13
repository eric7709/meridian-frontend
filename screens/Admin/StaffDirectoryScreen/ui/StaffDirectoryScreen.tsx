'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import StaffDirectoryHeader from './StaffDirectoryHeader';
import StaffDirectoryFilters from './StaffDirectoryFilters';
import StaffDirectoryTable from './StaffDirectoryTable';
import StaffDirectoryPagination from './StaffDirectoryPagination';
import { useSearchStaff } from '@/features/staff/hooks/useSearchStaff';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';

export default function StaffDirectoryScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Read current values directly from the URL
  const searchQuery = searchParams.get('q') || '';
  const roleFilter = searchParams.get('role') || 'All Roles';
  const deptFilter = searchParams.get('dept') || 'All Departments';
  const statusFilter = searchParams.get('status') || 'All Statuses';
  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || 10;
  const departments = useSearchDepartments({ page: 1, limit: 100 });
  const departmentId = departments.data?.data.find((department) => department.name === deptFilter)?.id;
  const staff = useSearchStaff({
    search: searchQuery || undefined,
    departmentId,
    staffRole: roleFilter === 'All Roles' ? undefined : roleFilter.toUpperCase().replace(' ', '_') as 'TEACHER' | 'ADMIN' | 'IT_SUPPORT' | 'PRINCIPAL',
    employmentType: statusFilter === 'All Statuses' ? undefined : statusFilter.toUpperCase().replace('-', '_').replace(' ', '_') as 'FULL_TIME' | 'PART_TIME' | 'CONTRACT',
    page, limit,
    sortBy: searchParams.get('sort') || 'staffNo',
    sortDirection: searchParams.get('order') || 'asc',
  });

  // 2. Helper function to update the URL
  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    // If value is default, remove it from URL to keep it clean
    if (value === '' || value.startsWith('All ')) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        
        <StaffDirectoryHeader />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          {/* 2. Pass URL values and the update function to Filters */}
          <StaffDirectoryFilters 
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            roleFilter={roleFilter}
            onRoleChange={(val) => updateQueryParams('role', val)}
            deptFilter={deptFilter}
            onDeptChange={(val) => updateQueryParams('dept', val)}
            statusFilter={statusFilter}
            onStatusChange={(val) => updateQueryParams('status', val)}
          />
          
          {/* 3. Pass URL values to Table (Ready for API) */}
          <StaffDirectoryTable staff={staff.data?.data ?? []} isLoading={staff.isPending} isError={staff.isError} />
          
          <StaffDirectoryPagination totalStaff={staff.data?.total ?? 0} />
        </div>

      </div>
    </div>
  );
}
