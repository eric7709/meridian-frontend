'use client';

import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useCreatePrefectPost } from '@/features/prefect/hooks/useCreatePrefectPost';
import { PREFECT_TITLES } from '@/features/prefect/utils';
import type { PrefectSection } from '@/features/prefect/types';

const field =
  'h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20';

/** Superadmin only: creates a new prefect post. */
export default function PrefectPostFormModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [section, setSection] = useState<PrefectSection>('SENIOR');
  const [error, setError] = useState('');
  const create = useCreatePrefectPost();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (create.isPending) return;
    if (!title.trim()) {
      setError('Post title is required.');
      return;
    }
    setError('');
    try {
      await create.mutateAsync({ title: title.trim(), section });
      toast.success('Post created');
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not create this post.'));
    }
  };

  return (
    <Modal
      title="Add Prefect Post"
      description="Posts are shared by every branch; each branch picks its own holder."
      onClose={() => !create.isPending && onClose()}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={create.isPending}
            className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="prefect-post-form"
            disabled={create.isPending}
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-[#2348c5] disabled:opacity-60"
          >
            {create.isPending && <Loader2 size={14} className="animate-spin" />}
            Create Post
          </button>
        </>
      }
    >
      <form id="prefect-post-form" onSubmit={submit} className="space-y-4">
        <div>
          <label htmlFor="prefect-title" className="mb-1.5 block text-[12px] font-bold text-[#14213D]">
            Post title <span className="text-[#C62828]">*</span>
          </label>
          <input
            id="prefect-title"
            list="prefect-title-options"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Sports Prefect"
            className={field}
          />
          <datalist id="prefect-title-options">
            {PREFECT_TITLES.map((t) => <option key={t} value={t} />)}
          </datalist>
          {error && <p className="mt-1 text-[11px] font-medium text-[#C62828]">{error}</p>}
        </div>

        <div>
          <label htmlFor="prefect-section" className="mb-1.5 block text-[12px] font-bold text-[#14213D]">Section</label>
          <select id="prefect-section" value={section} onChange={(e) => setSection(e.target.value as PrefectSection)} className={field}>
            <option value="SENIOR">Senior</option>
            <option value="JUNIOR">Junior</option>
          </select>
        </div>
      </form>
    </Modal>
  );
}
