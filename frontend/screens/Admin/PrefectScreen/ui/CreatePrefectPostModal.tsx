'use client';

import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { useCreatePrefectPost, type PrefectSection } from '@/features/prefect';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';

const SUGGESTIONS = [
  'Head Boy', 'Head Girl', 'Deputy Head Boy', 'Deputy Head Girl', 'Social Prefect', 'Sports Prefect',
  'Academic Prefect', 'Health Prefect', 'Library Prefect', 'Timekeeper', 'Sanitation Prefect', 'Press Prefect', 'Protocol Prefect',
];
const FIELD =
  'h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20';

/** Superadmin only: a new post becomes available to every branch's admin to fill. */
export default function CreatePrefectPostModal({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState('');
  const [section, setSection] = useState<PrefectSection>('SENIOR');
  const create = useCreatePrefectPost();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await create.mutateAsync({ title: title.trim(), section });
      toast.success(`${title.trim()} added.`);
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not add this post.'));
    }
  };

  return (
    <Modal
      title="Add prefect post"
      description="The post appears for every branch's admin to assign."
      onClose={onClose}
      footer={
        <>
          <button type="button" onClick={onClose} className="cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] hover:bg-slate-50">
            Cancel
          </button>
          <button
            type="submit"
            form="prefect-post-form"
            disabled={create.isPending || !title.trim()}
            className="cursor-pointer rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-bold text-white hover:bg-[#2549C4] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {create.isPending ? 'Adding…' : 'Add post'}
          </button>
        </>
      }
    >
      <form id="prefect-post-form" onSubmit={submit} className="space-y-4">
        <label className="block text-[12px] font-semibold text-[#14213D]">
          Post title
          <input
            required
            list="prefect-post-titles"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Sports Prefect"
            className={`${FIELD} mt-1.5`}
          />
          <datalist id="prefect-post-titles">{SUGGESTIONS.map((t) => <option key={t} value={t} />)}</datalist>
        </label>

        <label className="block text-[12px] font-semibold text-[#14213D]">
          Section
          <select value={section} onChange={(e) => setSection(e.target.value as PrefectSection)} className={`${FIELD} mt-1.5`}>
            <option value="SENIOR">Senior</option>
            <option value="JUNIOR">Junior</option>
          </select>
        </label>
      </form>
    </Modal>
  );
}
