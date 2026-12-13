'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import SubjectHeader from './SubjectHeader';
import SubjectFilters from './SubjectFilters';
import SubjectTable from './SubjectTable';
import SubjectPagination from './SubjectPagination';
import SubjectDeleteModal from './SubjectDeleteModal';
import SubjectFormModal from './SubjectFormModal';
import { PAGE_SIZE } from '../utils/constants';
import { isSubject, type SubjectResponse } from '../utils/types';
import { useSearchSubjects, useDeleteSubject, SubjectLevel_VALUES } from '@/features/subject';
import { useSearchDepartments } from '@/features/department';
import { getErrorMessage } from '@/shared/utils/apiError';

export default function SubjectScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get('q') || '';
  const levelParam = searchParams.get('level') || '';
  const levelFilter = (SubjectLevel_VALUES as readonly string[]).includes(levelParam) ? levelParam : undefined;
  const deptParam = searchParams.get('dept') || '';
  const page = Number(searchParams.get('page')) || 1;

  const subjects = useSearchSubjects({
    search: searchQuery || undefined,
    level: levelFilter,
    departmentId: Number(deptParam) || undefined,
    page,
    limit: PAGE_SIZE,
    sortBy: 'name',
    sortDirection: 'asc',
  });
  // The subjects API returns departmentId only, so resolve names from the departments list.
  const departments = useSearchDepartments({ page: 1, limit: 100 });
  const deptName = new Map((departments.data?.data ?? []).map((d) => [d.id, d.name]));
  const deleteSubject = useDeleteSubject();

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '' || value.startsWith('All ')) params.delete(key);
    else params.set(key, value);
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<SubjectResponse | null>(null);
  const [deletingSubject, setDeletingSubject] = useState<SubjectResponse | null>(null);

  const openCreateModal = () => { setEditingSubject(null); setIsModalOpen(true); };
  const openEditModal = (s: SubjectResponse) => { setEditingSubject(s); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingSubject(null); };

  const handleConfirmDelete = async (id: number) => {
    try {
      await deleteSubject.mutateAsync(id);
      toast.success('Subject deleted');
      setDeletingSubject(null);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not delete this subject.'));
    }
  };

  const rows = (subjects.data?.data ?? [])
    .filter(isSubject)
    .map((s) => ({ ...s, departmentName: s.departmentId ? deptName.get(s.departmentId) : undefined }));

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <SubjectHeader onAddClick={openCreateModal} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <SubjectFilters
            searchQuery={searchQuery}
            onSearchChange={(v) => updateQueryParams('q', v)}
            levelFilter={levelParam}
            onLevelChange={(v) => updateQueryParams('level', v)}
            departmentFilter={deptParam}
            departments={(departments.data?.data ?? []).filter((d) => d.type !== 'STAFF_ONLY')}
            onDepartmentChange={(v) => updateQueryParams('dept', v)}
          />

          <SubjectTable
            subjects={rows}
            isLoading={subjects.isPending}
            isError={subjects.isError}
            onViewClick={(s) => router.push(`/admin/subjects/${s.id}`)}
            onEditClick={openEditModal}
            onDeleteClick={setDeletingSubject}
          />

          <SubjectPagination totalItems={subjects.data?.total ?? 0} pageSize={PAGE_SIZE} />
        </div>
      </div>

      {isModalOpen && <SubjectFormModal subject={editingSubject} onClose={closeModal} />}
      {deletingSubject && (
        <SubjectDeleteModal
          subject={deletingSubject}
          onClose={() => setDeletingSubject(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}
