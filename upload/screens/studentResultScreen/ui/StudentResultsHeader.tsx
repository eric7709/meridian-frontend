'use client';

import { ChevronDown, Download } from 'lucide-react';

interface StudentResultsHeaderProps {
  currentSession: string;
  onSessionChange: (val: string) => void;
}

export default function StudentResultsHeader({ currentSession, onSessionChange }: StudentResultsHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
      
      {/* Title Section */}
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
          Results
        </h1>
        <p className="mt-0.5 text-[13px] text-[#5B6475]">
          View your performance by term or session
        </p>
      </div>
      
      {/* Controls Section */}
      <div className="flex items-center gap-2.5">
        
        {/* Session Dropdown */}
        <div className="relative">
          <select 
            value={currentSession}
            onChange={(e) => onSessionChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] pl-3 pr-8 text-[12px] font-semibold text-[#5B6475] outline-none cursor-pointer hover:bg-slate-100"
          >
            <option value="2026/2027">2026/2027</option>
            <option value="2025/2026">2025/2026</option>
            <option value="2024/2025">2024/2025</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>
        
        {/* Download Button */}
        <button className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]">
          <Download size={14} />
          Download PDF
        </button>
      </div>
    </div>
  );
}