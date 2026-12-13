'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import ClassroomHeader from './ClassroomHeader';
import ClassroomFilters from './ClassroomFilters';
import ClassroomTable from './ClassroomTable';
import ClassroomPagination from './ClassroomPagination';
import ClassroomDeleteModal from './ClassroomDeleteModal';
import ClassroomFormModal from './ClassroomFormModal';
import { PAGE_SIZE } from '../utils/constants';
import { isClassRoom, type ClassRoom } from '../utils/types';
import { useSearchClassRooms, useDeleteClassRoom, Level_VALUES } from '@/features/classroom';
import type { Level } from '@/features/classroom';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';

export default function ClassroomScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get('q') || '';
  const levelParam = searchParams.get('level') || '';
  const levelFilter = (Level_VALUES as readonly string[]).includes(levelParam) ? (levelParam as Level) : undefined;
  const page = Number(searchParams.get('page')) || 1;
  const departmentId = Number(searchParams.get('departmentId')) || undefined;
  const departments = useSearchDepartments({ page: 1, limit: 100 });

  const classrooms = useSearchClassRooms({
    search: searchQuery || undefined,
    level: levelFilter,
    departmentId,
    page,
    limit: PAGE_SIZE,
    sortBy: 'name',
    sortDirection: 'asc',
  });
  const deleteClassRoom = useDeleteClassRoom();

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '' || value.startsWith('All ')) params.delete(key);
    else params.set(key, value);
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState<ClassRoom | null>(null);
  const [deletingClassroom, setDeletingClassroom] = useState<ClassRoom | null>(null);

  const openCreateModal = () => { setEditingClassroom(null); setIsModalOpen(true); };
  const openEditModal = (cls: ClassRoom) => { setEditingClassroom(cls); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingClassroom(null); };

  const handleConfirmDelete = async (id: number) => {
    try {
      await deleteClassRoom.mutateAsync(id);
      toast.success('Classroom deleted');
      setDeletingClassroom(null);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not delete this classroom.'));
    }
  };

  const rows = (classrooms.data?.data ?? []).filter(isClassRoom);

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <ClassroomHeader onAddClick={openCreateModal} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <ClassroomFilters
            searchQuery={searchQuery}
            onSearchChange={(v) => updateQueryParams('q', v)}
            levelFilter={levelParam}
            onLevelChange={(v) => updateQueryParams('level', v)}
            departmentFilter={departmentId ? String(departmentId) : ''}
            onDepartmentChange={(v) => updateQueryParams('departmentId', v)}
            departments={departments.data?.data ?? []}
          />

          <ClassroomTable
            classes={rows}
            isLoading={classrooms.isPending}
            isError={classrooms.isError}
            onViewClick={(cls) => router.push(`/admin/classrooms/${cls.id}`)}
            onEditClick={openEditModal}
            onDeleteClick={setDeletingClassroom}
          />

          <ClassroomPagination totalItems={classrooms.data?.total ?? 0} pageSize={PAGE_SIZE} />
        </div>
      </div>

      {isModalOpen && <ClassroomFormModal classroom={editingClassroom} onClose={closeModal} />}
      {deletingClassroom && (
        <ClassroomDeleteModal
          classroom={deletingClassroom}
          onClose={() => setDeletingClassroom(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}
