'use client';

import { Crown, Plus } from 'lucide-react';

interface PrefectHeaderProps {
  total: number;
  assigned: number;
  /** False while a superadmin is on "All branches": holders belong to a branch, so none can be shown. */
  showHolders: boolean;
  isLoading: boolean;
  isSuperAdmin: boolean;
  onAdd: () => void;
}

export default function PrefectHeader({ total, assigned, showHolders, isLoading, isSuperAdmin, onAdd }: PrefectHeaderProps) {
  const vacant = total - assigned;
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">Prefects</h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#2F5BEA]">
            <Crown size={12} aria-hidden="true" />
            {isLoading ? '…' : `${total} ${total === 1 ? 'post' : 'posts'}`}
          </span>
          {showHolders && !isLoading && (
            <>
              <span className="rounded-full bg-[#E6F6F1] px-2.5 py-1 text-[11px] font-bold text-[#12805C]">{assigned} assigned</span>
              <span className="rounded-full bg-[#FFF4E0] px-2.5 py-1 text-[11px] font-bold text-[#B26A00]">{vacant} vacant</span>
            </>
          )}
        </div>

        {isSuperAdmin && (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 text-[12px] font-bold text-white transition hover:bg-[#2549C4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40"
          >
            <Plus size={14} aria-hidden="true" /> Add post
          </button>
        )}
      </div>
      <p className="mt-1 text-xs text-[#5B6475]">
        Every post created by the superadmin is listed here. Use the pen or plus to choose the student who holds it.
      </p>
      {!showHolders && (
        <p role="status" className="mt-3 rounded-lg bg-[#FFF4E0] px-3 py-2 text-[12px] font-medium text-[#8A5300]">
          Select a branch in the top bar to see who holds each post and to assign students.
        </p>
      )}
    </div>
  );
}
