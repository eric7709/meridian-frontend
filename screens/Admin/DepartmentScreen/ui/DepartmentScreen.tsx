'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import DepartmentHeader from './DepartmentHeader';
import DepartmentFilters from './DepartmentFilters';
import DepartmentTable from './DepartmentTable';
import DepartmentPagination from './DepartmentPagination';
import DepartmentDeleteModal from './DepartmentDeleteModal';
import DepartmentFormModal from './DepartmentFormModal';
import { useSearchDepartments, useDeleteDepartment } from '@/features/department';
import type { DepartmentResponse } from '@/features/department';
import { getErrorMessage } from '@/shared/utils/apiError';

const PAGE_SIZE = 10;

export default function DepartmentScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get('q') || '';
  const page = Number(searchParams.get('page')) || 1;

  const departments = useSearchDepartments({
    search: searchQuery || undefined,
    page,
    limit: PAGE_SIZE,
    sortBy: 'name',
    sortDirection: 'asc',
  });
  const deleteDepartment = useDeleteDepartment();

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '') params.delete(key);
    else params.set(key, value);
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<DepartmentResponse | null>(null);
  const [deletingDepartment, setDeletingDepartment] = useState<DepartmentResponse | null>(null);

  const openCreateModal = () => {
    setEditingDepartment(null);
    setIsModalOpen(true);
  };
  const openEditModal = (dept: DepartmentResponse) => {
    setEditingDepartment(dept);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDepartment(null);
  };

  const handleConfirmDelete = async (id: number) => {
    try {
      await deleteDepartment.mutateAsync(id);
      toast.success('Department deleted');
      setDeletingDepartment(null);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not delete this department.'));
    }
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <DepartmentHeader onAddClick={openCreateModal} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <DepartmentFilters
            searchQuery={searchQuery}
            onSearchChange={(v) => updateQueryParams('q', v)}
          />

          <DepartmentTable
            departments={departments.data?.data ?? []}
            isLoading={departments.isPending}
            isError={departments.isError}
            onViewClick={(d) => router.push(`/admin/departments/${d.id}`)}
            onEditClick={openEditModal}
            onDeleteClick={setDeletingDepartment}
          />

          <DepartmentPagination totalItems={departments.data?.total ?? 0} pageSize={PAGE_SIZE} />
        </div>
      </div>

      {isModalOpen && <DepartmentFormModal department={editingDepartment} onClose={closeModal} />}

      {deletingDepartment && (
        <DepartmentDeleteModal
          department={deletingDepartment}
          onClose={() => setDeletingDepartment(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}
