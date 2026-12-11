'use client';

import Link from 'next/link';
import { ArrowRight, Wallet } from 'lucide-react';
import { useStudentFeeBalance } from '@/features/feePayment/hooks/useFeeBalances';

const money = (v: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(v || 0);

/** A quick look at this term's school fees, with a link to the full page. */
export default function DashboardFees() {
  const { data, isPending } = useStudentFeeBalance(0);
  const hasFee = data?.expected != null;
  const expected = data?.expected ?? 0;
  const paid = data?.paid ?? 0;
  const balance = data?.balance ?? 0;
  const pct = expected > 0 ? Math.min(100, Math.round((paid / expected) * 100)) : 0;
  const cleared = hasFee && balance <= 0;

  return (
    <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2F5BEA]" style={{ width: 34, height: 34 }}><Wallet size={16} /></div>
          <h2 className="text-[14px] font-bold text-[#14213D]">School fees</h2>
        </div>
        <Link href="/student/fees" className="flex cursor-pointer items-center gap-1 text-[11px] font-bold text-[#2F5BEA] hover:underline">Open <ArrowRight size={12} /></Link>
      </div>

      {isPending ? <p className="text-sm text-slate-500">Loading…</p> : !hasFee ? (
        <p className="text-[12px] text-[#8A94A6]">No fee has been set for your class this term yet.</p>
      ) : (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A94A6]">{cleared ? 'Fully paid' : 'Balance to pay'}</p>
          <p className="mt-1 text-[26px] font-extrabold leading-none tracking-tight text-[#14213D]">{money(balance)}</p>
          <div className="mt-4" style={{ height: 8, borderRadius: 999, background: '#EEF1F6', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: cleared ? '#16A34A' : '#2F5BEA', borderRadius: 999 }} />
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-[#8A94A6]"><span>Paid {money(paid)}</span><span>Fee {money(expected)}</span></div>
          {!cleared && (
            <Link href="/student/fees" className="mt-4 flex cursor-pointer items-center justify-center rounded-lg bg-[#2F5BEA] py-2.5 text-[12px] font-bold hover:opacity-90" style={{ color: '#FFFFFF' }}>Pay now</Link>
          )}
        </>
      )}
    </div>
  );
}
