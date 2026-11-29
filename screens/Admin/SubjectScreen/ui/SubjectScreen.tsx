'use client';

import { useMemo, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import SubjectHeader from './SubjectHeader';
import SubjectFilters from './SubjectFilters';
import SubjectTable from './SubjectTable';
import SubjectPagination from './SubjectPagination';
import SubjectDeleteModal from './SubjectDeleteModal';
import SubjectFormModal from './SubjectFormModal';
import { ALL_SUBJECTS, DEPARTMENTS, PAGE_SIZE } from '../utils/constants';
import type { SubjectResponse } from '../utils/types';

export default function SubjectScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery      = searchParams.get('q')          || '';
  const levelFilter      = searchParams.get('level')      || '';
  const departmentFilter = searchParams.get('department') || '';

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

  const filtered = useMemo(() => {
    return ALL_SUBJECTS.filter((s) => {
      const matchesSearch =
        !searchQuery ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.code.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = !levelFilter || s.level === levelFilter;
      const matchesDept = !departmentFilter || String(s.departmentId) === departmentFilter;
      return matchesSearch && matchesLevel && matchesDept;
    });
  }, [searchQuery, levelFilter, departmentFilter]);

  const openCreateModal = () => { setEditingSubject(null); setIsModalOpen(true); };
  const openEditModal = (s: SubjectResponse) => { setEditingSubject(s); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingSubject(null); };

  const handleView = (s: SubjectResponse) => router.push(`/admin/subjects/${s.id}`);
  const handleConfirmDelete = async (id: number) => {
    console.log('Deleting subject:', id);
    await new Promise((r) => setTimeout(r, 600));
    setDeletingSubject(null);
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <SubjectHeader onAddClick={openCreateModal} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <SubjectFilters
            searchQuery={searchQuery}
            onSearchChange={(v) => updateQueryParams('q', v)}
            levelFilter={levelFilter}
            onLevelChange={(v) => updateQueryParams('level', v)}
            departmentFilter={departmentFilter}
            onDepartmentChange={(v) => updateQueryParams('department', v)}
            departments={DEPARTMENTS}
          />

          <SubjectTable
            subjects={filtered}
            onViewClick={handleView}
            onEditClick={openEditModal}
            onDeleteClick={setDeletingSubject}
          />

          <SubjectPagination totalItems={filtered.length} pageSize={PAGE_SIZE} />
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
