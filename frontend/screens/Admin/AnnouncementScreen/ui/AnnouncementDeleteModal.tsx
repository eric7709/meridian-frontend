'use client';

import { Trash2 } from 'lucide-react';

interface AnnouncementDeleteModalProps {
  title?: string;
  deleting: boolean;
  error: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function AnnouncementDeleteModal({
  title,
  deleting,
  error,
  onCancel,
  onConfirm,
}: AnnouncementDeleteModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/50 p-4"
      onClick={() => !deleting && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="announcement-delete-title"
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFEBEE] text-[#C62828]">
            <Trash2 size={18} aria-hidden="true" />
          </span>
          <h2 id="announcement-delete-title" className="text-base font-bold text-[#14213D]">
            Delete announcement?
          </h2>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-[#5B6475]">
          “{title}” will be removed for everyone who can see it. This cannot be undone.
        </p>
        {error && (
          <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
            {error}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-bold text-[#5B6475] hover:bg-[#F8F9FA] disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="rounded-lg bg-[#C62828] px-4 py-2 text-[12px] font-bold text-white hover:bg-[#a82020] disabled:opacity-40"
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
