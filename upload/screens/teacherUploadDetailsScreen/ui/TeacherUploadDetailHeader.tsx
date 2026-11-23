import { Download, Edit3, CheckCircle2 } from 'lucide-react';

export default function TeacherUploadDetailHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)] sm:flex-row sm:items-center">
      
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
            Mathematics · SS2 A
          </h1>
          {/* Status Badge */}
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-[11px] font-bold text-[#2E7D32]">
            <CheckCircle2 size={12} />
            Approved
          </span>
        </div>
        <p className="mt-1 text-[13px] text-[#5B6475]">
          First Term · 2026/27 · Submitted on 12 Oct 2026
        </p>
      </div>
      
      <div className="flex shrink-0 items-center gap-2.5">
        <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
          <Download size={14} className="text-[#5B6475]" />
          Download PDF
        </button>
        
        {/* We only show Edit if it's a Draft, but for UI purposes I'll include it */}
        <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50 hover:text-[#2F5BEA]">
          <Edit3 size={14} />
          Edit Scores
        </button>
      </div>

    </div>
  );
}