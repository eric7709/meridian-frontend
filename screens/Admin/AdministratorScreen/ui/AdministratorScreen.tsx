'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import ConfirmDeleteModal from '@/shared/ui/ConfirmDeleteModal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useAdministrators, useDeleteUser, useUserSetStatus } from '@/features/user';
import type { UserResponse } from '@/features/user';
import AdministratorHeader from './AdministratorHeader';
import AdministratorFilters from './AdministratorFilters';
import AdministratorTable from './AdministratorTable';
import AdministratorFormModal from './AdministratorFormModal';
import { ADMINISTRATOR_DELETE_HINT } from '../utils';

export default function AdministratorScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  const currentUser = useAuthStore((state) => state.user);
  const administrators = useAdministrators();
  const setStatus = useUserSetStatus();
  const deleteUser = useDeleteUser();

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '') params.delete(key);
    else params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const [editingAdmin, setEditingAdmin] = useState<UserResponse | null>(null);
  const [deletingAdmin, setDeletingAdmin] = useState<UserResponse | null>(null);

  const handleToggleStatus = async (admin: UserResponse) => {
    if (!admin.id) return;
    const activate = !admin.active;
    try {
      await setStatus.mutateAsync({ id: admin.id, active: activate });
      toast.success(activate ? 'Administrator activated.' : 'Administrator deactivated.');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not update administrator status.'));
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingAdmin?.id || deleteUser.isPending) return;
    try {
      await deleteUser.mutateAsync(deletingAdmin.id);
      toast.success('Administrator account deleted.');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not delete this administrator.'));
    } finally {
      setDeletingAdmin(null);
    }
  };

  const visible = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    const rows = administrators.data ?? [];
    if (!needle) return rows;
    return rows.filter((admin) =>
      [admin.fullName, admin.email, admin.identifier].some((value) => value?.toLowerCase().includes(needle)),
    );
  }, [administrators.data, searchQuery]);

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <AdministratorHeader />

        <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <AdministratorFilters searchQuery={searchQuery} onSearchChange={(v) => updateQueryParams('q', v)} />

          <AdministratorTable
            administrators={visible}
            currentUserId={currentUser?.id}
            isLoading={administrators.isPending}
            isError={administrators.isError}
            isStatusPending={setStatus.isPending}
            onEditClick={setEditingAdmin}
            onToggleStatus={handleToggleStatus}
            onDeleteClick={setDeletingAdmin}
          />
        </div>
      </div>

      {editingAdmin && <AdministratorFormModal administrator={editingAdmin} onClose={() => setEditingAdmin(null)} />}

      {deletingAdmin && (
        <ConfirmDeleteModal
          title="Delete administrator?"
          itemName={deletingAdmin.fullName ?? 'this administrator'}
          description={ADMINISTRATOR_DELETE_HINT}
          confirmLabel="Delete account"
          onConfirm={handleConfirmDelete}
          onClose={() => !deleteUser.isPending && setDeletingAdmin(null)}
        />
      )}
    </div>
  );
}
