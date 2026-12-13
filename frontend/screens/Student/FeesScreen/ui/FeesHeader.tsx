export default function FeesHeader({ studentName, studentNo, className }: { studentName?: string; studentNo?: string; className?: string }) {
  const details = [studentName, studentNo, className].filter(Boolean).join(' · ');
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">School Fees</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">See what you owe, pay online and review every payment.</p>
        </div>
        {details && (
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-1.5 text-[12px] font-semibold text-[#14213D]">{details}</span>
          </div>
        )}
      </div>
    </div>
  );
}
