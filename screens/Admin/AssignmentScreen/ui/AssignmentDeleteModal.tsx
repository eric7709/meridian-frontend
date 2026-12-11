// screens/Admin/AssignmentScreen/ui/AssignmentDeleteModal.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';
type Assignment = { id: number; teacher: string; subject: string; class: string; session: string; students: number };

interface AssignmentDeleteModalProps {
  assignment: Assignment;
  onClose: () => void;
  onConfirm: (id: number) => Promise<void> | void;
}

export default function AssignmentDeleteModal({
  assignment,
  onClose,
  onConfirm,
}: AssignmentDeleteModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);

  // Escape to close + body scroll lock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isDeleting) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cancelRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isDeleting, onClose]);

  const handleDelete = async () => {
    if (isDeleting) return;
    setIsDeleting(true);
    try {
      await onConfirm(assignment.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const rows: { label: string; value: string }[] = [
    { label: 'Teacher', value: assignment.teacher },
    { label: 'Subject', value: assignment.subject },
    { label: 'Class', value: assignment.class },
    { label: 'Session', value: assignment.session },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-assignment-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm"
        onClick={() => !isDeleting && onClose()}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEBEE] text-[#C62828]">
              <AlertTriangle size={16} />
            </div>
            <div>
              <h3
                id="delete-assignment-title"
                className="text-[16px] font-bold text-[#14213D]"
              >
                Delete Assignment
              </h3>
              <p className="text-[12px] text-[#8A94A6]">
                This action cannot be undone.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isDeleting}
            aria-label="Close"
            className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-6">
          <p className="text-[13px] leading-relaxed text-[#5B6475]">
            Are you sure you want to remove this teaching assignment? The
            teacher will no longer be assigned to this class and subject.
          </p>

          {/* Summary */}
          <div className="space-y-2 rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-3.5">
            {rows.map((row, idx) => (
              <div key={row.label}>
                {idx > 0 && <div className="mb-2 h-px w-full bg-[#E6E9F0]" />}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
                    {row.label}
                  </span>
                  <span className="text-[12px] font-semibold text-[#14213D]">
                    {row.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button
            ref={cancelRef}
            onClick={onClose}
            type="button"
            disabled={isDeleting}
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            type="button"
            disabled={isDeleting}
            className="flex items-center gap-1.5 rounded-lg bg-[#C62828] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#B71C1C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={14} />
                Delete Assignment
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}