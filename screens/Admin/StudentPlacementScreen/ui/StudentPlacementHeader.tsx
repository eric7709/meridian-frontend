'use client';

import { Plus, Download, ArrowUpCircle } from 'lucide-react';

interface StudentPlacementHeaderProps {
  onAddClick: () => void;
  onPromoteClick: () => void;
}

export default function StudentPlacementHeader({ onAddClick, onPromoteClick }: StudentPlacementHeaderProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Student Enrolments</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">Enrol existing students into classes for an academic session, or promote them to the next session.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
            <Download size={14} className="text-[#5B6475]" /> Export
          </button>
          <button onClick={onPromoteClick} className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
            <ArrowUpCircle size={14} className="text-[#2F5BEA]" /> Promote
          </button>
          <button onClick={onAddClick} className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]">
            <Plus size={14} /> New Enrolment
          </button>
        </div>
      </div>
    </div>
  );
}
