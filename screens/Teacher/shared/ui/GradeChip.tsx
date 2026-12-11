export const GRADE_STYLE: Record<string, string> = {
  A1: 'bg-[#E8F5E9] text-[#2E7D32]',
  B2: 'bg-[#E3F2FD] text-[#1565C0]',
  B3: 'bg-[#E3F2FD] text-[#1565C0]',
  C4: 'bg-[#FFF8E1] text-[#F57F17]',
  C5: 'bg-[#FFF8E1] text-[#F57F17]',
  C6: 'bg-[#FFF8E1] text-[#F57F17]',
  C3: 'bg-[#FFF8E1] text-[#F57F17]',
  D4: 'bg-[#FFF3E0] text-[#E65100]',
  D7: 'bg-[#FFF3E0] text-[#E65100]',
  E5: 'bg-[#FFEBEE] text-[#C62828]',
  E8: 'bg-[#FFEBEE] text-[#C62828]',
  F9: 'bg-[#FFCDD2] text-[#B71C1C]',
};

export default function GradeChip({ grade }: { grade?: string }) {
  if (!grade) return <span className="text-[#8A94A6]">—</span>;
  return (
    <span
      className={`inline-flex min-w-7 items-center justify-center rounded px-1.5 py-0.5 text-[11px] font-bold ${
        GRADE_STYLE[grade] ?? 'bg-[#F4F6FB] text-[#5B6475]'
      }`}
    >
      {grade}
    </span>
  );
}
