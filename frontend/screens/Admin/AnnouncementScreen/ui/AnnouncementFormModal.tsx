'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { AnnouncementRequest, AnnouncementResponse } from '@/features/announcement/types';
import BranchSelect from '@/shared/ui/BranchSelect';
import { getSelectedBranchId, useBranchChoice } from '@/features/branch';
import RecipientPicker, { recipientIds, type Group, type Recipients } from './RecipientPicker';

interface AnnouncementFormModalProps {
  open: boolean;
  editing: AnnouncementResponse | null;
  saving: boolean;
  error: string;
  onClose: () => void;
  /** `branchId`: the branch picked by a superadmin, null for school-wide, undefined when not theirs to pick. */
  onSubmit: (payload: AnnouncementRequest, branchId?: string | null) => void;
}

const FIELD =
  'w-full rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[13px] text-[#14213D] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20';

export default function AnnouncementFormModal({
  open,
  editing,
  saving,
  error,
  onClose,
  onSubmit,
}: AnnouncementFormModalProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [recipients, setRecipients] = useState<Recipients>({ group: 'ALL', people: [], sets: [] });
  // A superadmin posts to one branch or, with "All branches", school-wide. Editing never moves an announcement.
  const branch = useBranchChoice();
  const scope = editing ? undefined : branch.scope;
  const changeBranch = (id: string) => {
    branch.setBranchId(id);
    // People and class groups belong to the old branch, so start the audience over.
    setRecipients({ group: 'ALL', people: [], sets: [] });
  };

  useEffect(() => {
    if (!open) return;
    setTitle(editing?.title ?? '');
    setContent(editing?.content ?? '');
    branch.setBranchId(getSelectedBranchId());
    if (editing?.audience === 'SPECIFIC') {
      setRecipients({
        group: null,
        sets: [],
        people: (editing.recipients ?? []).map((r) => ({ id: r.id, fullName: r.fullName ?? `User ${r.id}`, role: r.role })),
      });
    } else {
      setRecipients({ group: (editing?.audience as Group | undefined) ?? 'ALL', people: [], sets: [] });
    }
  }, [open, editing]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, saving, onClose]);

  if (!open) return null;

  const valid = title.trim() !== '' && content.trim() !== '' && (recipients.group !== null || recipientIds(recipients).length > 0);

  const submit = () => {
    if (!valid) return;
    const payload: AnnouncementRequest = {
      title: title.trim(),
      content: content.trim(),
      audience: recipients.group ?? 'SPECIFIC',
    };
    if (!recipients.group) payload.recipientIds = recipientIds(recipients);
    onSubmit(payload, scope);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/50 p-4"
      onClick={() => !saving && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="announcement-form-title"
        className="flex max-h-[90vh] w-full max-w-[440px] flex-col rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#F0F2F5] px-6 py-5">
          <h2 id="announcement-form-title" className="text-base font-bold text-[#14213D]">
            {editing ? 'Edit announcement' : 'New announcement'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            className="rounded-lg p-1 text-[#8A94A6] transition hover:bg-[#F4F6FB] disabled:opacity-40"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-5 [scrollbar-color:#C9D1E3_transparent] [scrollbar-width:thin]">
          <div>
            <label htmlFor="ann-title" className="mb-1 block text-[12px] font-semibold text-[#14213D]">
              Title
            </label>
            <input
              id="ann-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Staff briefing — Monday 8am"
              className={FIELD}
            />
          </div>
          <div>
            <label htmlFor="ann-content" className="mb-1 block text-[12px] font-semibold text-[#14213D]">
              Message
            </label>
            <textarea
              id="ann-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              placeholder="Write the announcement…"
              className={FIELD}
            />
          </div>
          {!editing && (
            <BranchSelect
              value={branch.branchId}
              onChange={changeBranch}
              allowAll
              allLabel="All branches (school-wide)"
              hint="Choose one branch, or all branches to post school-wide."
            />
          )}
          <div>
            <span className="mb-1 block text-[12px] font-semibold text-[#14213D]">Who should see it</span>
            <RecipientPicker value={recipients} onChange={setRecipients} branchId={scope} />
          </div>
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
              {error}
            </p>
          )}
        </div>

        <div className="flex shrink-0 justify-end gap-2 border-t border-[#F0F2F5] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-bold text-[#5B6475] transition hover:bg-[#F8F9FA] disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!valid || saving}
            className="rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Post announcement'}
          </button>
        </div>
      </div>
    </div>
  );
}
