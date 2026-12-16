'use client';

import { ArrowRightLeft } from 'lucide-react';

interface TransferHeaderProps {
  selectedCount: number;
  onTransferClick: () => void;
  /** Off on views where there is nothing to select. */
  showButton?: boolean;
}

export default function TransferHeader({ selectedCount, onTransferClick, showButton = true }: TransferHeaderProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Transfers</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Move students and staff from one branch to another. Select people in the table, then transfer them.
          </p>
        </div>
        {showButton && (
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onTransferClick}
              disabled={selectedCount === 0}
              className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ArrowRightLeft size={14} />
              {selectedCount ? `Transfer ${selectedCount} selected` : 'Transfer'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
