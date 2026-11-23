import { CheckCircle2, XCircle, Download } from 'lucide-react';

export default function AdminResultReviewHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)] lg:flex-row lg:items-center">
      
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
            Mathematics · SS2 A
          </h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8E1] px-2.5 py-0.5 text-[11px] font-bold text-[#F57F17]">
            Pending Approval
          </span>
        </div>
        <p className="mt-1 text-[13px] text-[#5B6475]">
          Submitted by Mr. Adeyemi on 12 Oct 2026 · First Term · 2026/27
        </p>
      </div>
      
      <div className="flex flex-wrap shrink-0 items-center gap-2">
        <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
          <Download size={14} className="text-[#5B6475]" />
          Export
        </button>
        
        {/* Reject Button */}
        <button className="flex items-center gap-1.5 rounded-lg border border-[#FFCDD2] bg-[#FFEBEE] px-3 py-2 text-[12px] font-bold text-[#C62828] shadow-sm transition hover:bg-[#FFCDD2]">
          <XCircle size={14} />
          Reject
        </button>

        {/* Approve Button */}
        <button className="flex items-center gap-1.5 rounded-lg bg-[#2E7D32] px-3.5 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#1B5E20]">
          <CheckCircle2 size={14} />
          Approve & Publish
        </button>
      </div>

    </div>
  );
}