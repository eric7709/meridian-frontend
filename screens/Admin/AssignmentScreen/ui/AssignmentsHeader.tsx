import { Plus, Download } from 'lucide-react';

interface AssignmentsHeaderProps {
  onAssignClick: () => void;  // ✅ New prop
}

export default function AssignmentsHeader({ onAssignClick }: AssignmentsHeaderProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
            Teacher Assignments
          </h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Assign teachers to specific classes and subjects for the current session.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button className="flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50">
            <Download size={14} className="text-[#5B6475]" />
            Export
          </button>
          
          <button 
            onClick={onAssignClick}  // ✅ Wire up the click
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]"
          >
            <Plus size={14} />
            Assign Teacher
          </button>
        </div>

      </div>
    </div>
  );
}