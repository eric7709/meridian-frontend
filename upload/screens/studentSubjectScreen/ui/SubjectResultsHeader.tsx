import { ChevronDown, Download } from 'lucide-react';

export default function SubjectResultsHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-[28px] font-bold tracking-tight text-[#14213D]">Mathematics</h1>
        <p className="mt-1 text-[13px] text-[#5B6475]">
          Taught by Mr. Adeyemi · SS2 A
        </p>
      </div>
      
      <div className="flex items-center gap-2.5">
        <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
          All sessions
          <ChevronDown size={14} className="text-[#8A94A6]" />
        </button>
        <button className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]">
          <Download size={14} />
          Download PDF
        </button>
      </div>
    </div>
  );
}