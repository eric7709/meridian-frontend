'use client';

import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useUpdateUser } from '@/features/user';
import type { UserResponse } from '@/features/user';
import { roleLabel, toAdministratorForm, type AdministratorForm } from '../utils';

const field =
  'h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] outline-none focus:border-[#2F5BEA]';

interface AdministratorFormModalProps {
  administrator: UserResponse;
  onClose: () => void;
}

export default function AdministratorFormModal({ administrator, onClose }: AdministratorFormModalProps) {
  // Initialised from props; the parent mounts this modal fresh each time it opens.
  const [form, setForm] = useState<AdministratorForm>(toAdministratorForm(administrator));
  const updateUser = useUpdateUser();
  const isSaving = updateUser.isPending;

  const set = (key: keyof AdministratorForm, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    if (isSaving || !administrator.id) return;
    if (!form.fullName.trim() || !form.email.trim()) {
      toast.error('Enter the administrator name and email.');
      return;
    }
    try {
      await updateUser.mutateAsync({
        id: administrator.id,
        payload: { fullName: form.fullName.trim(), email: form.email.trim() },
      });
      toast.success('Administrator details updated.');
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not update administrator.'));
    }
  };

  return (
    <Modal
      title="Edit administrator"
      description="Update this administrator account."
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
            form="admin-form"
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white disabled:opacity-60"
          >
            {isSaving && <Loader2 size={13} className="animate-spin" />}
            {isSaving ? 'Saving…' : 'Save changes'}
          </button>
        </>
      }
    >
      <form id="admin-form" onSubmit={handleSave} className="grid gap-3">
        <label className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">
          Full name
          <input required type="text" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} className={field} />
        </label>
        <label className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">
          Email address
          <input required type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={field} />
        </label>
        <label className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">
          Role
          <input
            disabled
            value={roleLabel(administrator.role)}
            readOnly
            className={`${field} cursor-not-allowed bg-slate-50 text-slate-500`}
          />
        </label>
      </form>
    </Modal>
  );
}
