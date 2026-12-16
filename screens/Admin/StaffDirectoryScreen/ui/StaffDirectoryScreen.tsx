'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { toast } from 'sonner';
import StaffDirectoryHeader from './StaffDirectoryHeader';
import StaffDirectoryFilters from './StaffDirectoryFilters';
import StaffDirectoryTable from './StaffDirectoryTable';
import StaffDirectoryPagination from './StaffDirectoryPagination';
import { useSearchStaff } from '@/features/staff/hooks/useSearchStaff';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';
import { useDeleteStaff } from '@/features/staff/hooks/useDeleteStaff';
import { useSetStaffStatus } from '@/features/staff/hooks/useSetStaffStatus';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import type { StaffResponse } from '@/features/staff/types';
import ConfirmDeleteModal from '@/shared/ui/ConfirmDeleteModal';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';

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

  const currentUserId = useAuthStore((state) => (state.user?.id != null ? Number(state.user.id) : undefined));
  const deleteStaff = useDeleteStaff();
  const setStatus = useSetStaffStatus();
  const [deleting, setDeleting] = useState<StaffResponse | null>(null);
  const [toggling, setToggling] = useState<StaffResponse | null>(null);

  // Keep the last known total while the next page loads, so the pager doesn't collapse to page 1 of 1.
  const lastTotal = useRef(0);
  if (staff.data) lastTotal.current = staff.data.total;
  const total = staff.data?.total ?? lastTotal.current;

  // 2. Helper function to update the URL
  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    // If value is default, remove it from URL to keep it clean
    if (value === '' || value.startsWith('All ')) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    // A new filter or search means a new result set: go back to the first page.
    params.delete('page');

    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const confirmDelete = async () => {
    if (!deleting || deleting.id == null) return;
    try {
      await deleteStaff.mutateAsync(deleting.id);
      toast.success(`${deleting.userFullName ?? 'Staff member'} deleted.`);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not delete this staff member.'));
    } finally {
      setDeleting(null);
    }
  };

  const confirmToggle = async () => {
    if (!toggling || toggling.id == null) return;
    const activate = toggling.userActive === false;
    try {
      await setStatus.mutateAsync({ id: toggling.id, active: activate });
      toast.success(`${toggling.userFullName ?? 'Staff member'} ${activate ? 'activated' : 'deactivated'}.`);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not update this staff member.'));
    } finally {
      setToggling(null);
    }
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
          <StaffDirectoryTable
            staff={staff.data?.data ?? []}
            isLoading={staff.isPending}
            isError={staff.isError}
            currentUserId={currentUserId}
            onEdit={(row) => row.id != null && router.push(`/admin/staff/${row.id}/edit`)}
            onToggleStatus={setToggling}
            onDelete={setDeleting}
          />
          
          <StaffDirectoryPagination totalStaff={total} />
        </div>

        {deleting && (
          <ConfirmDeleteModal
            title="Delete staff member"
            itemName={deleting.userFullName ?? 'this staff member'}
            description="Their login is removed too. If they are linked to classes or assignments, deactivate them instead."
            onConfirm={() => void confirmDelete()}
            onClose={() => !deleteStaff.isPending && setDeleting(null)}
          />
        )}

        {toggling && (
          <Modal
            title={toggling.userActive === false ? 'Activate staff member' : 'Deactivate staff member'}
            onClose={() => !setStatus.isPending && setToggling(null)}
            footer={
              <>
                <button type="button" onClick={() => setToggling(null)} disabled={setStatus.isPending} className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50">Cancel</button>
                <button type="button" onClick={() => void confirmToggle()} disabled={setStatus.isPending} className="rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-[#2549C4] disabled:opacity-60">
                  {setStatus.isPending ? 'Please wait…' : toggling.userActive === false ? 'Activate' : 'Deactivate'}
                </button>
              </>
            }
          >
            <p className="text-[13px] text-[#5B6475]">
              {toggling.userActive === false
                ? <>Let <span className="font-semibold text-[#14213D]">{toggling.userFullName}</span> sign in again?</>
                : <><span className="font-semibold text-[#14213D]">{toggling.userFullName}</span> will be signed out and won&rsquo;t be able to sign in until you activate them again. Their records are kept.</>}
            </p>
          </Modal>
        )}

      </div>
    </div>
  );
}
