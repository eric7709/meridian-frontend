// screens/Admin/AssignmentScreen/ui/AssignmentsScreen.tsx
'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import AssignmentsHeader from './AssignmentsHeader';
import AssignmentsFilters from './AssignmentsFilters';
import AssignmentsTable from './AssignmentsTable';
import AssignmentsPagination from './AssignmentsPagination';
import AssignmentFormModal, { type Assignment } from './AssignmentFormModal';
import AssignmentDeleteModal from './AssignmentDeleteModal';

export default function AssignmentsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // ── Form modal (create + edit share one modal) ─────────────
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(
    null,
  );

  // ── Delete modal ───────────────────────────────────────────
  const [deletingAssignment, setDeletingAssignment] =
    useState<Assignment | null>(null);

  // ── URL-backed filters ─────────────────────────────────────
  const searchQuery = searchParams.get('q') || '';
  const sessionFilter = searchParams.get('session') || 'All Sessions';
  const classFilter = searchParams.get('class') || 'All Classes';
  const teacherFilter = searchParams.get('teacher') || 'All Teachers';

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

  // ── Form modal handlers ────────────────────────────────────
  const openCreateModal = () => {
    setEditingAssignment(null);
    setIsModalOpen(true);
  };

  const openEditModal = (assignment: Assignment) => {
    setEditingAssignment(assignment);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAssignment(null);
  };

  // ── Delete modal handlers ──────────────────────────────────
  const openDeleteModal = (assignment: Assignment) => {
    setDeletingAssignment(assignment);
  };

  const closeDeleteModal = () => {
    setDeletingAssignment(null);
  };

  const handleConfirmDelete = async (id: number) => {
    // Future: DELETE /api/meridian/assignments/{id}
    console.log('Deleting assignment:', id);
    await new Promise((resolve) => setTimeout(resolve, 600)); // fake latency
    setDeletingAssignment(null);
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <AssignmentsHeader onAssignClick={openCreateModal} />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <AssignmentsFilters
            searchQuery={searchQuery}
            onSearchChange={(val) => updateQueryParams('q', val)}
            sessionFilter={sessionFilter}
            onSessionChange={(val) => updateQueryParams('session', val)}
            classFilter={classFilter}
            onClassChange={(val) => updateQueryParams('class', val)}
            teacherFilter={teacherFilter}
            onTeacherChange={(val) => updateQueryParams('teacher', val)}
          />

          <AssignmentsTable
            onEditClick={openEditModal}
            onDeleteClick={openDeleteModal}
          />

          <AssignmentsPagination />
        </div>
      </div>

      {/* Form modal — auto-detects create vs edit */}
      {isModalOpen && (
        <AssignmentFormModal
          assignment={editingAssignment}
          onClose={closeModal}
        />
      )}

      {/* Delete modal */}
      {deletingAssignment && (
        <AssignmentDeleteModal
          assignment={deletingAssignment}
          onClose={closeDeleteModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}