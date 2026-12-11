'use client';

import { Loader2 } from 'lucide-react';

interface Props {
  total: number;
  optional: string[];
  isPending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** A last look before the choices become final. */
export default function ConfirmRegistrationModal({ total, optional, isPending, onConfirm, onCancel }: Props) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14213D]/45 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget && !isPending) onCancel(); }}>
      <div role="dialog" aria-modal="true" className="w-full max-w-md rounded-xl border border-[#E6E9F0] bg-white p-6 shadow-[0_20px_60px_rgba(20,33,61,0.2)]">
        <h2 className="text-[16px] font-bold text-[#14213D]">Register these subjects?</h2>
        <p className="mt-2 text-[13px] text-[#5B6475]">You will take <b>{total}</b> subjects this session. Your optional choices cannot be changed after this.</p>
        {optional.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">{optional.map((name) => <li key={name} className="rounded-full bg-[#F0F4FF] px-3 py-1 text-[12px] font-semibold text-[#2F5BEA]">{name}</li>)}</ul>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onCancel} disabled={isPending} className="h-9 rounded-lg border border-[#E6E9F0] px-4 text-[12px] font-semibold text-[#5B6475] hover:bg-slate-50">Go back</button>
          <button type="button" onClick={onConfirm} disabled={isPending} className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 text-[12px] font-bold text-white disabled:opacity-60">
            {isPending && <Loader2 size={13} className="animate-spin" />}Yes, register
          </button>
        </div>
      </div>
    </div>
  );
}
