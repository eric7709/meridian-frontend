'use client';

import { useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useSearchTeachingAssignments, useCreateTeachingAssignment, useUpdateTeachingAssignment, useDeleteTeachingAssignment, useBulkCreateTeachingAssignments } from '@/features/teachingAssignment/hooks';
import { toast } from 'sonner';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks';
import type { TeachingAssignmentResponse } from '@/features/teachingAssignment/types';
import AssignmentsHeader from './AssignmentsHeader';
import AssignmentsFilters from './AssignmentsFilters';
import { getErrorMessage } from '@/shared/utils/apiError';
import AssignmentsTable from './AssignmentsTable';
import AssignmentsPagination from './AssignmentsPagination';
import AssignmentFormModal from './AssignmentFormModal';
import AssignmentDeleteModal from './AssignmentDeleteModal';

export default function AssignmentsScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<TeachingAssignmentResponse | null>(null);
  const [deletingAssignment, setDeletingAssignment] = useState<TeachingAssignmentResponse | null>(null);
  const page = Number(searchParams.get('page') || 1);
  const limit = Number(searchParams.get('limit') || 10);
  const query = searchParams.get('q') || '';
  const sessionId = Number(searchParams.get('sessionId')) || undefined;
  const classRoomId = Number(searchParams.get('classRoomId')) || undefined;
  const teacherId = Number(searchParams.get('teacherId')) || undefined;
  const sortBy = searchParams.get('sort') || 'teacherName';
  const sortDirection = searchParams.get('order') || 'asc';

  const listQuery = useSearchTeachingAssignments({ search: query || undefined, sessionId, classRoomId, teacherId, page, limit, sortBy, sortDirection });
  const createMutation = useCreateTeachingAssignment();
  const updateMutation = useUpdateTeachingAssignment();
  const deleteMutation = useDeleteTeachingAssignment();
  const bulkMutation = useBulkCreateTeachingAssignments();
  const sessionQuery = useSearchAcademicSessions({ page: 1, limit: 100 });
  const sessionLabels = Object.fromEntries((sessionQuery.data?.data ?? []).map(item => [item.id, item.label]));
  const rows = listQuery.data?.data ?? [];
  const total = listQuery.data?.total ?? 0;
  const totalPages = Math.max(1, listQuery.data?.totalPages ?? 1);

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === 'all') params.delete(key); else params.set(key, value);
    params.set('page', '1');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleSave = async (payload: { teacherId: number; subjectId: number; classId: number; sessionId: number }) => {
    if (editingAssignment?.id) await updateMutation.mutateAsync({ id: editingAssignment.id, payload });
    else await createMutation.mutateAsync(payload);
    setIsModalOpen(false);
    setEditingAssignment(null);
  };

  const handleSaveMany = async (payload: { teacherIds: number[]; subjectId: number; classId: number; sessionId: number }) => {
    const result = await bulkMutation.mutateAsync(payload);
    if (result.created) toast.success(`${result.created} teacher${result.created === 1 ? '' : 's'} assigned.`);
    if (result.skipped.length) toast.info(`Already assigned, skipped: ${result.skipped.join(', ')}.`);
    setIsModalOpen(false);
    setEditingAssignment(null);
  };

  const handleDelete = async (id: number) => {
    if (!id) return;
    await deleteMutation.mutateAsync(id);
    setDeletingAssignment(null);
  };

  const busy = bulkMutation.isPending || createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;
  const error = listQuery.error || createMutation.error || updateMutation.error || deleteMutation.error;

  return <div className="min-h-full font-sans text-slate-800"><div className="space-y-4">
    <AssignmentsHeader onAssignClick={() => { setEditingAssignment(null); setIsModalOpen(true); }} />
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <AssignmentsFilters searchQuery={query} onSearchChange={v => updateQueryParams('q', v)} sessionId={sessionId} onSessionChange={v => updateQueryParams('sessionId', v)} classRoomId={classRoomId} onClassChange={v => updateQueryParams('classRoomId', v)} teacherId={teacherId} onTeacherChange={v => updateQueryParams('teacherId', v)} />
      {error && <div role="alert" className="m-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{getErrorMessage(error, 'Unable to complete the request.')}</div>}
      <AssignmentsTable rows={rows} loading={listQuery.isLoading} sessionLabels={sessionLabels} sortBy={sortBy} sortDirection={sortDirection} onSort={(key) => { const next = new URLSearchParams(searchParams.toString()); next.set('sort', key); next.set('order', sortBy === key && sortDirection === 'asc' ? 'desc' : 'asc'); router.replace(`${pathname}?${next.toString()}`, { scroll: false }); }} onEditClick={row => { setEditingAssignment(row); setIsModalOpen(true); }} onDeleteClick={setDeletingAssignment} />
      <AssignmentsPagination page={page} totalPages={totalPages} total={total} limit={limit} onPageChange={v => updateQueryParams('page', String(v))} />
    </div>
    {isModalOpen && <AssignmentFormModal assignment={editingAssignment} busy={busy} onClose={() => { setIsModalOpen(false); setEditingAssignment(null); }} onSave={handleSave} onSaveMany={handleSaveMany} />}
    {deletingAssignment && <AssignmentDeleteModal assignment={{ id: deletingAssignment.id ?? 0, teacher: deletingAssignment.teacherName ?? 'Teacher', subject: deletingAssignment.subjectName ?? 'Subject', class: deletingAssignment.className ?? 'Class', session: '', students: 0 }} onClose={() => setDeletingAssignment(null)} onConfirm={handleDelete} />}
  </div></div>;
}
