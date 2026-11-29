'use client';

import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

interface ConfirmDeleteModalProps {
  title: string;
  itemName: string;
  description?: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ConfirmDeleteModal({
  title,
  itemName,
  description,
  confirmLabel = 'Delete',
  onConfirm,
  onClose,
}: ConfirmDeleteModalProps) {
  return (
    <Modal
      title={title}
      onClose={onClose}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-[#C62828] px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-[#A31F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] focus-visible:ring-offset-2"
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <div className="flex gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFEBEE] text-[#C62828]">
          <AlertTriangle size={18} aria-hidden="true" />
        </div>
        <div className="text-[13px] text-[#5B6475]">
          <p>
            Delete <span className="font-semibold text-[#14213D]">{itemName}</span>? This can&rsquo;t be undone.
          </p>
          {description && <p className="mt-1.5">{description}</p>}
        </div>
      </div>
    </Modal>
  );
}
