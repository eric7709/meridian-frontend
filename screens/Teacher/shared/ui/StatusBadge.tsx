const STYLES: Record<string, { chip: string; dot: string; label: string }> = {
  APPROVED: { chip: 'bg-[#E8F5E9] text-[#2E7D32]', dot: 'bg-[#2E7D32]', label: 'Approved' },
  PENDING: { chip: 'bg-[#FFF8E1] text-[#F57F17]', dot: 'bg-[#F57F17]', label: 'In review' },
  REJECTED: { chip: 'bg-[#FFEBEE] text-[#C62828]', dot: 'bg-[#C62828]', label: 'Returned' },
  DRAFT: { chip: 'bg-[#F4F6FB] text-[#5B6475]', dot: 'bg-[#8A94A6]', label: 'Draft' },
};

export const statusStyle = (status?: string) => STYLES[status ?? 'DRAFT'] ?? STYLES.DRAFT;

export default function StatusBadge({ status }: { status?: string }) {
  const style = statusStyle(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${style.chip}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {style.label}
    </span>
  );
}
