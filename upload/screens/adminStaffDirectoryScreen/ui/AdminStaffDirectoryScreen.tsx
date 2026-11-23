'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import AdminStaffDirectoryHeader from './AdminStaffDirectoryHeader';
import AdminStaffDirectoryFilters from './AdminStaffDirectoryFilters';
import AdminStaffDirectoryTable from './AdminStaffDirectoryTable';
import AdminStaffDirectoryPagination from './AdminStaffDirectoryPagination';

export default function AdminStaffDirectoryScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 1. Read current values directly from the URL
  const searchQuery = searchParams.get('q') || '';
  const roleFilter = searchParams.get('role') || 'All Roles';
  const deptFilter = searchParams.get('dept') || 'All Departments';
  const statusFilter = searchParams.get('status') || 'All Statuses';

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
        
        <AdminStaffDirectoryHeader />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          {/* 2. Pass URL values and the update function to Filters */}
          <AdminStaffDirectoryFilters 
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
          <AdminStaffDirectoryTable />
          
          <AdminStaffDirectoryPagination />
        </div>

      </div>
    </div>
  );
}