interface ResultReviewRejectPanelProps {
  reason: string;
  rejecting: boolean;
  onReasonChange: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ResultReviewRejectPanel({
  reason,
  rejecting,
  onReasonChange,
  onCancel,
  onConfirm,
}: ResultReviewRejectPanelProps) {
  return (
    <section className="rounded-2xl border border-red-200 bg-white p-4">
      <label htmlFor="reject-reason" className="block text-xs font-semibold text-[#14213D]">
        Reason for rejection
      </label>
      <textarea
        id="reject-reason"
        value={reason}
        onChange={(e) => onReasonChange(e.target.value)}
        rows={3}
        className="mt-2 w-full rounded-lg border border-[#E6E9F0] p-3 text-sm outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/15"
        placeholder="Explain what needs to be corrected…"
      />
      <div className="mt-2 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-[#E6E9F0] px-4 py-2 text-xs font-semibold text-[#5B6475] hover:bg-[#F8F9FA]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={!reason.trim() || rejecting}
          className="rounded-lg bg-[#C62828] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
        >
          {rejecting ? 'Rejecting…' : 'Confirm rejection'}
        </button>
      </div>
    </section>
  );
}
