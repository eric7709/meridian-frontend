'use client';

import { AlertCircle } from 'lucide-react';
import type { FeeBalance, FeeStatus } from '@/features/feePayment/types';

interface Props {
  rows: FeeBalance[];
  hasTerm: boolean;
  isPending: boolean;
  isError: boolean;
  onRecord: (row: FeeBalance) => void;
}

const money = (value?: number | null) =>
  value == null ? '—' : new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(value);

const STATUS: Record<FeeStatus, { label: string; cls: string }> = {
  PAID: { label: 'Paid', cls: 'bg-emerald-50 text-emerald-700' },
  PART_PAID: { label: 'Part paid', cls: 'bg-amber-50 text-amber-700' },
  UNPAID: { label: 'Unpaid', cls: 'bg-red-50 text-red-700' },
  NO_FEE: { label: 'No fee set', cls: 'bg-slate-100 text-slate-600' },
};

export default function FeeBalancesTable({ rows, hasTerm, isPending, isError, onRecord }: Props) {
  if (!hasTerm) return <p className="p-8 text-center text-xs text-[#8A94A6]">Choose a term to see who has paid and who owes.</p>;
  if (isError) return <div className="flex items-center gap-2 p-6 text-xs text-amber-700"><AlertCircle size={16} />Balances could not be loaded.</div>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] text-left text-[12px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Student</th><th className="px-3 py-3">Class</th>
            <th className="px-3 py-3">Fee</th><th className="px-3 py-3">Paid</th><th className="px-3 py-3">Balance</th>
            <th className="px-3 py-3">Plan</th><th className="px-3 py-3">Status</th><th className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {isPending ? <tr><td colSpan={8} className="p-10 text-center text-xs text-[#8A94A6]">Loading balances…</td></tr> :
            rows.length ? rows.map((row) => {
              const status = STATUS[row.status ?? 'NO_FEE'];
              const canPay = row.status === 'UNPAID' || row.status === 'PART_PAID';
              return (
                <tr key={row.studentId} className="transition hover:bg-slate-50/60">
                  <td className="px-5 py-3"><p className="font-semibold text-[#14213D]">{row.studentName}</p><p className="mt-0.5 font-mono text-[10px] text-[#8A94A6]">{row.studentNo}</p></td>
                  <td className="px-3 py-3">{row.className}</td>
                  <td className="px-3 py-3">{money(row.expected)}</td>
                  <td className="px-3 py-3">{money(row.paid)}</td>
                  <td className="px-3 py-3 font-semibold text-[#14213D]">{money(row.balance)}</td>
                  <td className="px-3 py-3 text-[11px]">{row.plan ? `${row.paymentsMade ?? 0} of ${row.plan}` : '—'}</td>
                  <td className="px-3 py-3"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${status.cls}`}>{status.label}</span></td>
                  <td className="px-5 py-3 text-right">
                    {canPay && <button type="button" onClick={() => onRecord(row)} className="h-7 rounded border border-[#E6E9F0] px-2.5 text-[11px] font-semibold text-[#2F5BEA] transition hover:border-[#2F5BEA]">Record payment</button>}
                  </td>
                </tr>
              );
            }) : <tr><td colSpan={8} className="p-10 text-center text-xs text-[#8A94A6]">No students match these filters.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
