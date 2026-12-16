'use client';

import { useState, type FormEvent } from 'react';
import { Loader2, Search } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useBranchPrincipals, useCreateBranch, useUpdateBranch } from '@/features/branch';
import type { BranchRecord, BranchRequest } from '@/features/branch';
import { BRANCH_TEXT_FIELDS, emptyBranchForm, toBranchForm } from '../utils';

const field =
  'h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] outline-none focus:border-[#2F5BEA]';

interface BranchFormModalProps {
  /** Provided → EDIT mode. Null/undefined → CREATE mode. */
  branch?: BranchRecord | null;
  onClose: () => void;
}

export default function BranchFormModal({ branch, onClose }: BranchFormModalProps) {
  const isEditMode = Boolean(branch);

  // Initialised from props; the parent mounts this modal fresh each time it opens.
  const [form, setForm] = useState<BranchRequest>(branch ? toBranchForm(branch) : emptyBranchForm);
  const [principalSearch, setPrincipalSearch] = useState('');

  const createBranch = useCreateBranch();
  const updateBranch = useUpdateBranch();
  const isSaving = createBranch.isPending || updateBranch.isPending;
  const principals = useBranchPrincipals(principalSearch);

  const set = (key: keyof BranchRequest, value: string | number | boolean | undefined) =>
    setForm((current) => ({ ...current, [key]: value }));

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    if (isSaving) return;
    try {
      if (branch) {
        await updateBranch.mutateAsync({ id: branch.id, payload: form });
        toast.success('Branch updated');
      } else {
        await createBranch.mutateAsync(form);
        toast.success('Branch created');
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save branch.'));
    }
  };

  return (
    <Modal
      title={isEditMode ? 'Edit branch' : 'Add branch'}
      description="Create the branch first, then optionally attach an existing principal staff member."
      onClose={() => !isSaving && onClose()}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="rounded-lg border px-4 py-2 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            form="branch-form"
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white disabled:opacity-60"
          >
            {isSaving && <Loader2 size={13} className="animate-spin" />}
            {isSaving ? 'Saving…' : 'Save branch'}
          </button>
        </>
      }
    >
      <form id="branch-form" onSubmit={handleSave} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {BRANCH_TEXT_FIELDS.map(([key, label]) => (
          <label key={key} className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">
            {label}
            <input
              required={key === 'name'}
              type={key === 'email' ? 'email' : 'text'}
              value={String(form[key] ?? '')}
              onChange={(e) => set(key, e.target.value)}
              className={field}
            />
          </label>
        ))}

        <div className="grid gap-2 sm:col-span-2">
          <label className="text-[11px] font-semibold text-[#5B6475]">Principal (optional)</label>
          <div className="relative">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
            <input
              value={principalSearch}
              onChange={(e) => setPrincipalSearch(e.target.value)}
              placeholder="Search existing principal staff…"
              className={field}
              style={{ paddingLeft: '2.75rem' }}
            />
          </div>
          <select
            value={form.principalId ? String(form.principalId) : ''}
            onChange={(e) => set('principalId', e.target.value ? Number(e.target.value) : undefined)}
            className={field}
          >
            <option value="">No principal assigned</option>
            {principals.data?.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullName} · {p.email}
              </option>
            ))}
          </select>
          <p className="text-[10px] text-[#8A94A6]">
            Only existing staff whose linked user has the Principal role appear. Create the principal staff record
            first, then assign them here.
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold">
          <input type="checkbox" checked={Boolean(form.active)} onChange={(e) => set('active', e.target.checked)} />
          Active branch
        </label>
      </form>
    </Modal>
  );
}
