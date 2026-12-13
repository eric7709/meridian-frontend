interface ResultEntryProgressProps {
  total: number;
  marked: number;
  loading?: boolean;
}

export default function ResultEntryProgress({ total, marked, loading = false }: ResultEntryProgressProps) {
  const remaining = Math.max(0, total - marked);
  const percent = total > 0 ? Math.round((marked / total) * 100) : 0;

  if (loading) {
    return (
      <div className="animate-pulse flex-1 rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
        <div className="h-7 w-1/2 rounded bg-[#E6E9F0]" />
        <div className="mt-4 h-2.5 w-full rounded-full bg-[#F0F2F5]" />
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col justify-center rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-extrabold text-[#14213D]">{marked}</span>
          <span className="text-[13px] font-medium text-[#5B6475]">/ {total} students marked</span>
        </div>
        <span
          className={`rounded-md px-2 py-1 text-[11px] font-bold ${
            remaining === 0 ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF8E1] text-[#F57F17]'
          }`}
        >
          {remaining === 0 ? 'All marked' : `${remaining} remaining`}
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Students marked"
        className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]"
      >
        <div
          className="h-full rounded-full bg-[#2F5BEA] transition-[width] duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
