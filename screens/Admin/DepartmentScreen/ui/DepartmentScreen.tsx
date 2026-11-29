// screens/Admin/DepartmentScreen/ui/DepartmentScreen.tsx
'use client';

import { useMemo, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import DepartmentHeader from './DepartmentHeader';
import DepartmentFilters from './DepartmentFilters';
import DepartmentTable from './DepartmentTable';
import DepartmentPagination from './DepartmentPagination';
import DepartmentDeleteModal from './DepartmentDeleteModal';
import DepartmentFormModal from './DepartmentFormModal';
import { ALL_DEPARTMENTS, PAGE_SIZE } from '../utils/constants';
import type { Department } from '../utils/types';

// Teacher label lookup — used to compare IDs from the URL against dept.headTeacher
const TEACHER_LABELS: Record<string, string> = {
  t1: 'Mr. O. Adeyemi',
  t2: 'Mrs. C. Belo',
  t3: 'Mr. Eze',
  t4: 'Ms. Nwosu',
  t5: 'Mrs. Okoro',
  t6: 'Mr. Ibrahim',
};

export default function DepartmentScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery  = searchParams.get('q')      || '';
  const statusFilter = searchParams.get('status') || '';
  const headFilter   = searchParams.get('head')   || '';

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

  // ── Modal state ────────────────────────────────────────
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] =
    useState<Department | null>(null);

  // ── Delete state ───────────────────────────────────────
  const [deletingDepartment, setDeletingDepartment] =
    useState<Department | null>(null);

  // ── Filtered list ──────────────────────────────────────
  const filtered = useMemo(() => {
    const headLabel = TEACHER_LABELS[headFilter];

    return ALL_DEPARTMENTS.filter((d) => {
      const matchesSearch =
        !searchQuery ||
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.code.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = !statusFilter || d.status === statusFilter;
      const matchesHead = !headLabel || d.headTeacher === headLabel;
      return matchesSearch && matchesStatus && matchesHead;
    });
  }, [searchQuery, statusFilter, headFilter]);

  // ── Handlers ───────────────────────────────────────────
  const handleView = (dept: Department) =>
    router.push(`/admin/departments/${dept.id}`);

  const openCreateModal = () => {
    setEditingDepartment(null);
    setIsModalOpen(true);
  };

  const openEditModal = (dept: Department) => {
    setEditingDepartment(dept);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDepartment(null);
  };

  const handleConfirmDelete = async (id: number) => {
    console.log('Deleting department:', id);
    await new Promise((r) => setTimeout(r, 600));
    setDeletingDepartment(null);
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <DepartmentHeader onAddClick={openCreateModal} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <DepartmentFilters
            searchQuery={searchQuery}
            onSearchChange={(v) => updateQueryParams('q', v)}
            statusFilter={statusFilter}
            onStatusChange={(v) => updateQueryParams('status', v)}
            headFilter={headFilter}
            onHeadChange={(v) => updateQueryParams('head', v)}
          />

          <DepartmentTable
            departments={filtered}
            onViewClick={handleView}
            onEditClick={openEditModal}
            onDeleteClick={setDeletingDepartment}
          />

          <DepartmentPagination
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
          />
        </div>
      </div>

      {/* Create / Edit modal */}
      {isModalOpen && (
        <DepartmentFormModal
          department={editingDepartment}
          onClose={closeModal}
        />
      )}

      {/* Delete modal */}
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