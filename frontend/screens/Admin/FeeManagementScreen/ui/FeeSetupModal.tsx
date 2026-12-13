'use client';

import { useEffect, useState } from 'react';
import { Loader2, Wallet, X } from 'lucide-react';
import { toast } from 'sonner';
import { useFeeStructure, useSaveFeeStructure } from '@/features/feePayment/hooks';
import { CLASS_LEVELS, type ClassLevel } from '@/features/feePayment/types';
import { getErrorMessage } from '@/shared/utils/apiError';
import BranchSelect from '@/shared/ui/BranchSelect';
import { useBranchChoice } from '@/features/branch';

interface Props {
  termId: number;
  termLabel: string;
  onClose: () => void;
}

/** What each class level pays for the term. Part payments and unpaid counts are measured against this. */
export default function FeeSetupModal({ termId, termLabel, onClose }: Props) {
  // Fees are set per branch. A superadmin picks which; the amounts shown are that branch's current ones.
  const branch = useBranchChoice();
  const structure = useFeeStructure(termId, { branchId: branch.scope, enabled: !branch.missing });
  const save = useSaveFeeStructure();
  const [amounts, setAmounts] = useState<Record<ClassLevel, string>>(() => Object.fromEntries(CLASS_LEVELS.map((l) => [l, ''])) as Record<ClassLevel, string>);

  useEffect(() => {
    if (!structure.data) return;
    setAmounts(Object.fromEntries(CLASS_LEVELS.map((l) => {
      const row = structure.data.find((s) => s.level === l);
      return [l, row?.amount != null ? String(row.amount) : ''];
    })) as Record<ClassLevel, string>);
  }, [structure.data]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await save.mutateAsync({
        termId,
        items: CLASS_LEVELS.map((level) => ({ level, amount: amounts[level] ? Number(amounts[level]) : null })),
        branchId: branch.scope,
      });
      toast.success('Fees saved.');
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not save the fees.'));
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14213D]/45 p-4 backdrop-blur-[2px]" onMouseDown={(e) => { if (e.target === e.currentTarget && !save.isPending) onClose(); }}>
      <form onSubmit={submit} role="dialog" aria-modal="true" className="flex flex-col overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_20px_60px_rgba(20,33,61,0.2)]" style={{ width: '100%', maxWidth: 320, maxHeight: '80vh' }}>
        <div className="flex items-start gap-3 border-b border-[#E6E9F0] px-4 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2F5BEA]"><Wallet size={18} /></span>
          <div>
            <h2 className="text-[15px] font-bold text-[#14213D]">Set fees</h2>
            <p className="mt-1 text-[11px] leading-4 text-[#8A94A6]">Fee per class level for {termLabel}. Leave empty if a level pays nothing.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="ml-auto rounded-lg p-1.5 text-[#8A94A6] hover:bg-slate-100"><X size={17} /></button>
        </div>
        <div className="space-y-3 overflow-y-auto px-4 py-3">
          <BranchSelect value={branch.branchId} onChange={branch.setBranchId} />
          {branch.missing ? <p className="text-xs text-[#8A94A6]">Choose a branch to set its fees.</p> : structure.isPending ? <p className="text-xs text-[#8A94A6]">Loading…</p> : CLASS_LEVELS.map((level) => (
            <label key={level} className="flex items-center justify-between gap-4 text-[12px] font-semibold text-[#5B6475]">
              {level}
              <input type="number" min="0" step="0.01" value={amounts[level]} onChange={(e) => setAmounts((prev) => ({ ...prev, [level]: e.target.value }))} placeholder="₦ amount" style={{ width: 96 }} className="h-9 rounded-lg border border-[#E6E9F0] px-3 text-xs font-normal text-[#14213D] outline-none focus:border-[#2F5BEA]" />
            </label>
          ))}
        </div>
        <div className="flex justify-end gap-2 border-t border-[#E6E9F0] px-5 py-3">
          <button type="button" onClick={onClose} disabled={save.isPending} className="h-8 rounded-lg border border-[#E6E9F0] px-3 text-[12px] font-semibold text-[#5B6475] hover:bg-slate-50">Cancel</button>
          <button disabled={save.isPending || structure.isPending || branch.missing} className="inline-flex h-8 items-center gap-2 rounded-lg bg-[#2F5BEA] px-3.5 text-[12px] font-semibold text-white hover:bg-[#2348c5] disabled:opacity-60">
            {save.isPending && <Loader2 size={13} className="animate-spin" />}Save fees
          </button>
        </div>
      </form>
    </div>
  );
}
