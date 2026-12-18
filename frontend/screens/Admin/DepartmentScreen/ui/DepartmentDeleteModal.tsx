'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';
import type { DepartmentResponse } from '@/features/department';

interface DepartmentDeleteModalProps {
  department: DepartmentResponse;
  onClose: () => void;
  onConfirm: (id: number) => Promise<void> | void;
}

export default function DepartmentDeleteModal({
  department,
  onClose,
  onConfirm,
}: DepartmentDeleteModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);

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
      await onConfirm(department.id as number);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="delete-dept-title" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm" onClick={() => !isDeleting && onClose()} />

      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEBEE] text-[#C62828]">
              <AlertTriangle size={16} />
            </div>
            <div>
              <h3 id="delete-dept-title" className="text-[16px] font-bold text-[#14213D]">Delete Department</h3>
              <p className="text-[12px] text-[#8A94A6]">This action cannot be undone.</p>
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

        <div className="space-y-4 p-6">
          <p className="text-[13px] leading-relaxed text-[#5B6475]">
            Are you sure you want to delete this department? Teachers and subjects assigned to it will need to be reassigned.
          </p>

          <div className="flex items-center gap-3 rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F0F4FF] text-[11px] font-bold text-[#2F5BEA]">
              {(department.name ?? '?').slice(0, 3).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-[#14213D]">{department.name}</p>
              <p className="mt-0.5 truncate text-[11px] text-[#8A94A6]">
                {department.headStaffName ? `Head: ${department.headStaffName}` : 'No head assigned'}
              </p>
            </div>
          </div>
        </div>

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
                Delete Department
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
