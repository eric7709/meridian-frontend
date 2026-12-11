// screens/Admin/StudentDirectoryScreen/ui/StudentDirectoryHeader.tsx
import { Users, Plus } from 'lucide-react';

interface StudentDirectoryHeaderProps {
  total?: number;
  onAddClick?: () => void;
}

export default function StudentDirectoryHeader({ total, onAddClick }: StudentDirectoryHeaderProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
              Student Directory
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F6FB] px-2.5 py-0.5 text-[11px] font-bold text-[#2F5BEA]">
              <Users size={12} />
              {total === undefined ? '—' : total.toLocaleString()} Enrolled
            </span>
          </div>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Manage all student records, enrollment statuses, and academic profiles.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">

          {onAddClick && (
            <button
              onClick={onAddClick}
              className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3 py-1.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5]"
            >
              <Plus size={14} />
              Add Student
            </button>
          )}
        </div>
      </div>
    </div>
  );
}