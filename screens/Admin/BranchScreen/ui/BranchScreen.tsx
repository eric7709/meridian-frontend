'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import ConfirmDeleteModal from '@/shared/ui/ConfirmDeleteModal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import { useBranchManagement, useDeleteBranch } from '@/features/branch';
import type { BranchRecord } from '@/features/branch';
import BranchHeader from './BranchHeader';
import BranchFilters from './BranchFilters';
import BranchTable from './BranchTable';
import BranchFormModal from './BranchFormModal';
import BranchDetailsModal from './BranchDetailsModal';
import { BRANCH_DELETE_HINT } from '../utils';

export default function BranchScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  const branches = useBranchManagement();
  const deleteBranch = useDeleteBranch();

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '') params.delete(key);
    else params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<BranchRecord | null>(null);
  const [deletingBranch, setDeletingBranch] = useState<BranchRecord | null>(null);
  const [viewingBranch, setViewingBranch] = useState<BranchRecord | null>(null);

  const openCreateModal = () => {
    setEditingBranch(null);
    setIsModalOpen(true);
  };
  const openEditModal = (branch: BranchRecord) => {
    setEditingBranch(branch);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingBranch(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingBranch || deleteBranch.isPending) return;
    const target = deletingBranch;
    try {
      await deleteBranch.mutateAsync(target.id);
      toast.success(`${target.name} deleted`);
    } catch (error) {
      // the server says what the branch still owns
      toast.error(getErrorMessage(error, 'Could not delete branch.'));
    } finally {
      setDeletingBranch(null);
    }
  };

  /** Switch the whole app to this branch and land on its dashboard. */
  const handleOpen = (branch: BranchRecord) => {
    useBranchStore.getState().setSelectedBranchId(String(branch.id));
    window.location.href = '/admin/dashboard';
  };

  const visible = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    const rows = branches.data ?? [];
    if (!needle) return rows;
    return rows.filter((branch) =>
      [branch.name, branch.code, branch.city, branch.state, branch.principalName].some((value) =>
        value?.toLowerCase().includes(needle),
      ),
    );
  }, [branches.data, searchQuery]);

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <BranchHeader onAddClick={openCreateModal} />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <BranchFilters searchQuery={searchQuery} onSearchChange={(v) => updateQueryParams('q', v)} />

          <BranchTable
            branches={visible}
            isLoading={branches.isPending}
            isError={branches.isError}
            onViewClick={setViewingBranch}
            onEditClick={openEditModal}
            onDeleteClick={setDeletingBranch}
            onOpenClick={handleOpen}
          />
        </div>
      </div>

      {viewingBranch && <BranchDetailsModal branch={viewingBranch} onClose={() => setViewingBranch(null)} />}

      {isModalOpen && <BranchFormModal branch={editingBranch} onClose={closeModal} />}

      {deletingBranch && (
        <ConfirmDeleteModal
          title="Delete branch"
          itemName={deletingBranch.name}
          description={BRANCH_DELETE_HINT}
          onConfirm={handleConfirmDelete}
          onClose={() => !deleteBranch.isPending && setDeletingBranch(null)}
        />
      )}
    </div>
  );
}
