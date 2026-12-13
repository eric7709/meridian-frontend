type Props = { className?: string };

export default function ClassSubjectSetupHeader({ className }: Props) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Class Subject Structure</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">Set compulsory subjects and separate optional choice groups for each class.</p>
        </div>
        {className && (
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#2F5BEA] shadow-sm">{className}</span>
          </div>
        )}
      </div>
    </div>
  );
}
