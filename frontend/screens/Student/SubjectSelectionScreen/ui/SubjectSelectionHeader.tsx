type Props = { sessionLabel?: string; className?: string; compulsoryCount?: number; groupCount?: number };

export default function SubjectSelectionHeader({ sessionLabel, className, compulsoryCount, groupCount }: Props) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Subject Registration</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            {className ? `${className} offers ` : 'Your class offers '}
            {compulsoryCount ?? 0} compulsory subject{compulsoryCount === 1 ? '' : 's'}
            {groupCount ? ` and ${groupCount} optional group${groupCount === 1 ? '' : 's'}` : ''}.
            Compulsory subjects are already yours; choose the required ones in each optional group.
          </p>
        </div>
        {sessionLabel && (
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 text-[12px] font-semibold text-[#2F5BEA]">{sessionLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
}
