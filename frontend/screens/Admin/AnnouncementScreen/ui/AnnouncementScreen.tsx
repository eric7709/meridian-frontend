'use client';

import { useState } from 'react';
import {
  useCreateAnnouncement,
  useDeleteAnnouncement,
  useSearchAnnouncements,
  useUpdateAnnouncement,
} from '@/features/announcement/hooks';
import type { AnnouncementAudience, AnnouncementRequest, AnnouncementResponse } from '@/features/announcement/types';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import AnnouncementHeader from './AnnouncementHeader';
import AnnouncementFilters from './AnnouncementFilters';
import AnnouncementList from './AnnouncementList';
import AnnouncementFormModal from './AnnouncementFormModal';
import AnnouncementDeleteModal from './AnnouncementDeleteModal';

const PAGE_SIZE = 10;

const errorMessage = (e: unknown, fallback: string) => {
  const err = e as { response?: { data?: { message?: string } }; message?: string };
  return err?.response?.data?.message || err?.message || fallback;
};

export default function AnnouncementScreen() {
  const [search, setSearch] = useState('');
  const [audience, setAudience] = useState('');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AnnouncementResponse | null>(null);
  const [deleting, setDeleting] = useState<AnnouncementResponse | null>(null);
  const [formError, setFormError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [notice, setNotice] = useState('');
  const isSuper = useAuthStore((s) => (s.user as { superAdmin?: boolean } | null)?.superAdmin);

  const list = useSearchAnnouncements({
    search: search || undefined,
    audience: (audience || undefined) as AnnouncementAudience | undefined,
    page,
    limit: PAGE_SIZE,
    sortBy: 'createdAt',
    sortDirection: 'desc',
  });
  const create = useCreateAnnouncement();
  const update = useUpdateAnnouncement();
  const remove = useDeleteAnnouncement();

  const items = list.data?.data ?? [];
  const total = list.data?.total ?? 0;
  const totalPages = Math.max(1, list.data?.totalPages ?? Math.ceil(total / PAGE_SIZE));

  const openCreate = () => {
    setEditing(null);
    setFormError('');
    setFormOpen(true);
  };

  const openEdit = (item: AnnouncementResponse) => {
    setEditing(item);
    setFormError('');
    setFormOpen(true);
  };

  const submit = async (payload: AnnouncementRequest, branchId?: string | null) => {
    setFormError('');
    try {
      if (editing?.id) {
        await update.mutateAsync({ id: editing.id, payload });
        setNotice('Announcement updated.');
      } else {
        await create.mutateAsync({ payload, branchId });
        setNotice('Announcement posted.');
        setPage(1);
      }
      setFormOpen(false);
    } catch (e) {
      setFormError(errorMessage(e, 'Could not save the announcement.'));
    }
  };

  const confirmDelete = async () => {
    if (!deleting?.id) return;
    setDeleteError('');
    try {
      await remove.mutateAsync(deleting.id);
      setNotice('Announcement deleted.');
      setDeleting(null);
    } catch (e) {
      setDeleteError(errorMessage(e, 'Could not delete the announcement.'));
    }
  };

  return (
    <div className="min-h-full space-y-4 font-sans text-slate-800">
      <AnnouncementHeader total={list.data ? total : undefined} onAddClick={openCreate} />

      {notice && (
        <p role="status" className="rounded-lg bg-green-50 p-3 text-xs text-green-700">
          {notice}
        </p>
      )}

      <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
        <AnnouncementFilters
          search={search}
          onSearchChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          audience={audience}
          onAudienceChange={(v) => {
            setAudience(v);
            setPage(1);
          }}
        />

        {list.error ? (
          <p role="alert" className="m-4 rounded-lg bg-red-50 p-3 text-xs text-red-700">
            {errorMessage(list.error, 'Unable to load announcements.')}
          </p>
        ) : (
          <AnnouncementList items={items} loading={list.isLoading} canModify={(a) => !a.schoolWide || Boolean(isSuper)} onEdit={openEdit} onDelete={(a) => { setDeleteError(''); setDeleting(a); }} />
        )}

        {total > PAGE_SIZE && (
          <div className="flex items-center justify-between border-t border-[#E6E9F0] bg-[#F8F9FA] px-5 py-3 text-[12px] text-[#5B6475]">
            <span>
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      <AnnouncementFormModal
        open={formOpen}
        editing={editing}
        saving={create.isPending || update.isPending}
        error={formError}
        onClose={() => setFormOpen(false)}
        onSubmit={submit}
      />

      {deleting && (
        <AnnouncementDeleteModal
          title={deleting.title}
          deleting={remove.isPending}
          error={deleteError}
          onCancel={() => setDeleting(null)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}
