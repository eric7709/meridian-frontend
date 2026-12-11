import { AlertCircle, Receipt } from 'lucide-react';
import type { FeePaymentResponse } from '@/features/feePayment/types';

const money = (value: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(value || 0);

interface Props {
  payments: FeePaymentResponse[];
  termLabels: Map<number | undefined, { term: string; session: string }>;
  isPending: boolean;
  isError: boolean;
  scopeLabel: string;
}

export default function FeePaymentHistoryTable({ payments, termLabels, isPending, isError, scopeLabel }: Props) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex items-center gap-3 border-b border-[#E6E9F0] px-5 py-4">
        <div className="flex items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2F5BEA]" style={{ width: 34, height: 34 }}><Receipt size={16} /></div>
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Payment history</h2>
          <p className="text-[11px] text-[#8A94A6]">{scopeLabel}</p>
        </div>
      </div>

      {isError ? (
        <div className="flex items-center gap-2 p-6 text-sm text-amber-700"><AlertCircle size={17} />Fee records are unavailable. The school may have disabled the Fees module.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] text-[#5B6475]" style={{ minWidth: 780 }}>
            <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th className="px-5 py-3">Date</th><th className="px-3 py-3">Term</th><th className="px-3 py-3">Reference</th>
                <th className="px-3 py-3">Amount</th><th className="px-3 py-3">Instalment</th><th className="px-3 py-3">Balance after</th><th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {isPending ? <tr><td colSpan={7} className="p-8 text-center text-slate-400">Loading payment history…</td></tr>
                : payments.length === 0 ? <tr><td colSpan={7} className="p-8 text-center text-slate-400">No payments recorded for this selection.</td></tr>
                : payments.map((item) => {
                  const label = termLabels.get(item.termId);
                  const partPaid = item.balanceAfter != null && item.balanceAfter > 0;
                  return (
                    <tr key={item.id} className="transition hover:bg-slate-50/60">
                      <td className="px-5 py-3 font-medium text-[#14213D]">{item.paidOn ? new Date(`${item.paidOn}T00:00:00`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}</td>
                      <td className="px-3 py-3"><p className="font-semibold text-[#14213D]">{label?.term ?? (item.termId ? `Term #${item.termId}` : '—')}</p><p className="text-[11px] text-[#8A94A6]">{label?.session}</p></td>
                      <td className="px-3 py-3 font-mono text-[11px]">{item.reference || '—'}</td>
                      <td className="px-3 py-3 font-bold text-[#14213D]">{money(Number(item.amount || 0))}</td>
                      <td className="px-3 py-3 text-[12px]">{item.plan && item.plan > 1 ? `${item.instalmentNo} of ${item.plan}` : partPaid ? `Part ${item.instalmentNo}` : 'Full payment'}</td>
                      <td className="px-3 py-3 text-[12px] font-semibold">{item.balanceAfter == null ? '—' : money(item.balanceAfter)}</td>
                      <td className="px-5 py-3"><span className="rounded-full px-2.5 py-1 text-[11px] font-bold" style={partPaid ? { background: '#FFF6E0', color: '#B7791F' } : { background: '#E8F7EE', color: '#15803D' }}>{partPaid ? 'Part paid' : 'Paid'}</span></td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
