'use client';

import { Plus } from 'lucide-react';

interface AnnouncementHeaderProps {
  total?: number;
  onAddClick: () => void;
}

export default function AnnouncementHeader({ total, onAddClick }: AnnouncementHeaderProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Announcements</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Post notices for teachers, students or everyone.
            {total !== undefined && <span className="ml-1 font-semibold text-[#14213D]">{total} posted</span>}
          </p>
        </div>
        <button
          type="button"
          onClick={onAddClick}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]"
        >
          <Plus size={14} aria-hidden="true" />
          New announcement
        </button>
      </div>
    </div>
  );
}
