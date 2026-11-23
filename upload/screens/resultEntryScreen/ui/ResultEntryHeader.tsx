import { Upload, FileEdit } from 'lucide-react';

export default function ResultEntryHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)] sm:flex-row sm:items-center">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
          Mathematics · SS2 A
        </h1>
        <p className="mt-0.5 text-[13px] text-[#5B6475]">
          First Term · 2026/27 · Enter each student for this term, then submit.
        </p>
      </div>
      
      <div className="flex shrink-0 items-center gap-2.5">
        <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
          <Upload size={14} className="text-[#5B6475]" />
          Upload file
        </button>
        <button className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]">
          Submit results
        </button>
      </div>
    </div>
  );
}