'use client';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';

import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useDeletePrefectPost, usePrefectPosts, type PrefectPostResponse } from '@/features/prefect';
import ConfirmDeleteModal from '@/shared/ui/ConfirmDeleteModal';
import { getErrorMessage } from '@/shared/utils/apiError';
import PrefectHeader from './PrefectHeader';
import PrefectFilters from './PrefectFilters';
import PrefectTable from './PrefectTable';
import AssignPrefectModal from './AssignPrefectModal';
import CreatePrefectPostModal from './CreatePrefectPostModal';

export default function PrefectScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get('q') || '';
  const sectionFilter = searchParams.get('section') || 'All Sections';
  const statusFilter = searchParams.get('status') || 'All Statuses';

  const posts = usePrefectPosts();
  const deletePost = useDeletePrefectPost();
  const isSuperAdmin = Boolean(useAuthStore((s) => (s.user as { superAdmin?: boolean } | null)?.superAdmin));
  const selectedBranchId = useBranchStore((state) => state.selectedBranchId);
  // A superadmin on All branches has no single branch's prefect holders to manage.
  const branchPicked = !isSuperAdmin || Boolean(selectedBranchId);

  const [assigning, setAssigning] = useState<PrefectPostResponse | null>(null);
  const [deleting, setDeleting] = useState<PrefectPostResponse | null>(null);
  const [creating, setCreating] = useState(false);

  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '' || value.startsWith('All ')) params.delete(key);
    else params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const all = posts.data ?? [];
  const needle = searchQuery.trim().toLowerCase();
  const visible = all.filter((post) => {
    const matchesText =
      !needle ||
      post.title.toLowerCase().includes(needle) ||
      (post.studentName ?? '').toLowerCase().includes(needle) ||
      (post.studentNo ?? '').toLowerCase().includes(needle);
    const matchesSection = sectionFilter === 'All Sections' || post.section === sectionFilter.toUpperCase();
    const matchesStatus =
      !branchPicked || statusFilter === 'All Statuses' || (statusFilter === 'Assigned') === (post.studentId != null);
    return matchesText && matchesSection && matchesStatus;
  });
  const assignedCount = all.filter((post) => post.studentId != null).length;

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await deletePost.mutateAsync(deleting.id);
      toast.success(`${deleting.title} deleted.`);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not delete this post.'));
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <PrefectHeader
          total={all.length}
          assigned={assignedCount}
          showHolders={branchPicked}
          isLoading={posts.isPending}
          isSuperAdmin={isSuperAdmin}
          onAdd={() => setCreating(true)}
        />

        <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <PrefectFilters
            searchQuery={searchQuery}
            onSearchChange={(value) => updateQueryParams('q', value)}
            sectionFilter={sectionFilter}
            onSectionChange={(value) => updateQueryParams('section', value)}
            statusFilter={statusFilter}
            onStatusChange={(value) => updateQueryParams('status', value)}
            showStatus={branchPicked}
          />

          <PrefectTable
            posts={visible}
            isLoading={posts.isPending}
            isError={posts.isError}
            onRetry={() => void posts.refetch()}
            showHolders={branchPicked}
            canAssign={branchPicked}
            isSuperAdmin={isSuperAdmin}
            onAssign={setAssigning}
            onDelete={setDeleting}
          />

          {!posts.isPending && !posts.isError && (
            <p className="border-t border-[#E6E9F0] px-5 py-3 text-[12px] text-[#5B6475]">
              Showing {visible.length} of {all.length} {all.length === 1 ? 'post' : 'posts'}
            </p>
          )}
        </div>
      </div>

      {assigning && <AssignPrefectModal post={assigning} onClose={() => setAssigning(null)} />}
      {creating && <CreatePrefectPostModal onClose={() => setCreating(false)} />}
      {deleting && (
        <ConfirmDeleteModal
          title="Delete prefect post"
          itemName={`${deleting.title} (${deleting.section === 'SENIOR' ? 'Senior' : 'Junior'})`}
          description="The post is removed for every branch, along with whoever holds it."
          onConfirm={() => void confirmDelete()}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
