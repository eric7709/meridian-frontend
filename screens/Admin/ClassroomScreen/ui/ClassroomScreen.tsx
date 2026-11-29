'use client';

import { useMemo, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import ClassroomHeader from './ClassroomHeader';
import ClassroomFilters from './ClassroomFilters';
import ClassroomTable from './ClassroomTable';
import ClassroomPagination from './ClassroomPagination';
import ClassroomDeleteModal from './ClassroomDeleteModal';
import ClassroomFormModal, { type AdminClassroomFormData } from './ClassroomFormModal';
import { ALL_CLASSROOMS, PAGE_SIZE } from '../utils/constants';
import type { ClassRoom } from '../utils/types';

export default function ClassroomScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery   = searchParams.get('q')       || '';
  const levelFilter   = searchParams.get('level')   || '';
  const sessionFilter = searchParams.get('session') || '';

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '' || value.startsWith('All ')) params.delete(key);
    else params.set(key, value);
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState<AdminClassroomFormData | null>(null);
  const [deletingClassroom, setDeletingClassroom] = useState<ClassRoom | null>(null);

  const filtered = useMemo(() => {
    return ALL_CLASSROOMS.filter((c) => {
      const matchesSearch =
        !searchQuery ||
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (c.formTeacherName ?? '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = !levelFilter || c.level === levelFilter;
      const matchesSession = !sessionFilter || c.sessionLabel === sessionFilter;
      return matchesSearch && matchesLevel && matchesSession;
    });
  }, [searchQuery, levelFilter, sessionFilter]);

  const openCreateModal = () => { setEditingClassroom(null); setIsModalOpen(true); };
  const openEditModal = (cls: ClassRoom) => {
    setEditingClassroom({
      id: cls.id,
      name: cls.name,
      level: cls.level,
      arm: cls.arm,
      formTeacherName: cls.formTeacherName,
      sessionLabel: cls.sessionLabel,
    });
    setIsModalOpen(true);
  };
  const closeModal = () => { setIsModalOpen(false); setEditingClassroom(null); };

  const handleView = (cls: ClassRoom) => router.push(`/admin/classrooms/${cls.id}`);
  const handleConfirmDelete = async (id: number) => {
    console.log('Deleting classroom:', id);
    await new Promise((r) => setTimeout(r, 600));
    setDeletingClassroom(null);
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <ClassroomHeader onAddClick={openCreateModal} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <ClassroomFilters
            searchQuery={searchQuery}
            onSearchChange={(v) => updateQueryParams('q', v)}
            levelFilter={levelFilter}
            onLevelChange={(v) => updateQueryParams('level', v)}
            sessionFilter={sessionFilter}
            onSessionChange={(v) => updateQueryParams('session', v)}
          />

          <ClassroomTable
            classes={filtered}
            onViewClick={handleView}
            onEditClick={openEditModal}
            onDeleteClick={setDeletingClassroom}
          />

          <ClassroomPagination totalItems={filtered.length} pageSize={PAGE_SIZE} />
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
