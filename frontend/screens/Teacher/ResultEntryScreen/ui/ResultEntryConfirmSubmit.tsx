import { useEffect } from 'react';
import { AlertTriangle, Send, X } from 'lucide-react';

interface ResultEntryConfirmSubmitProps {
  open: boolean;
  total: number;
  marked: number;
  unsaved: number;
  submitting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ResultEntryConfirmSubmit({
  open,
  total,
  marked,
  unsaved,
  submitting,
  onCancel,
  onConfirm,
}: ResultEntryConfirmSubmitProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, submitting, onCancel]);

  if (!open) return null;

  const notMarked = Math.max(0, total - marked);
  const nothingToSubmit = marked === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/50 p-4"
      onClick={() => !submitting && onCancel()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-submit-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0FF] text-[#2F5BEA]">
              <Send size={18} aria-hidden="true" />
            </div>
            <h2 id="confirm-submit-title" className="text-base font-bold text-[#14213D]">
              Submit results for review?
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            aria-label="Close"
            className="rounded-lg p-1 text-[#8A94A6] transition hover:bg-[#F4F6FB] disabled:opacity-40"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#E8F5E9] p-3">
            <p className="text-2xl font-extrabold text-[#2E7D32]">{marked}</p>
            <p className="text-[12px] font-medium text-[#2E7D32]">Students with scores</p>
          </div>
          <div className={`rounded-xl p-3 ${notMarked > 0 ? 'bg-[#FFF8E1]' : 'bg-[#F4F6FB]'}`}>
            <p className={`text-2xl font-extrabold ${notMarked > 0 ? 'text-[#F57F17]' : 'text-[#5B6475]'}`}>
              {notMarked}
            </p>
            <p className={`text-[12px] font-medium ${notMarked > 0 ? 'text-[#F57F17]' : 'text-[#5B6475]'}`}>
              Without scores
            </p>
          </div>
        </div>

        {nothingToSubmit ? (
          <p className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-[12px] text-red-700">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            Save at least one student&apos;s score before submitting.
          </p>
        ) : (
          <p className="mt-4 text-[13px] leading-relaxed text-[#5B6475]">
            {notMarked > 0
              ? `${notMarked} student${notMarked === 1 ? '' : 's'} will be left out of this subject because they have no saved score. Once submitted, you cannot edit scores unless the sheet is rejected.`
              : 'Every student has a saved score. Once submitted, you cannot edit scores unless the sheet is rejected.'}
          </p>
        )}

        {unsaved > 0 && !nothingToSubmit && (
          <p className="mt-3 flex items-start gap-2 rounded-lg bg-[#FFF8E1] p-3 text-[12px] text-[#F57F17]">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
            {unsaved} student{unsaved === 1 ? ' has' : 's have'} unsaved changes that will not be included. Save
            them first.
          </p>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-bold text-[#5B6475] transition hover:bg-[#F8F9FA] disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={submitting || nothingToSubmit}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send size={13} aria-hidden="true" />
            {submitting ? 'Submitting…' : 'Yes, submit'}
          </button>
        </div>
      </div>
    </div>
  );
}
