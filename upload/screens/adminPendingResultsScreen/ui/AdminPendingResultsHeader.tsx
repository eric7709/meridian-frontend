import { CheckCircle2, Download } from 'lucide-react';

export default function AdminPendingResultsHeader() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
              Pending Results
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E1] px-2.5 py-0.5 text-[11px] font-bold text-[#F57F17]">
              <CheckCircle2 size={12} />
              12 Awaiting Approval
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Review results submitted by teachers before they are published to students.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
            <Download size={14} className="text-[#5B6475]" />
            Export Log
          </button>
        </div>

      </div>
    </div>
  );
}