'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import type { OnlinePaymentResult } from '@/features/feePayment/hooks/useOnlinePayment';
import { feePaymentKeys } from '@/features/feePayment/utils';
import { apiPath } from '@/features/common/utils';
import axiosInstance from '@/shared/utils/axiosInstance';
import RetryPaymentButton from './RetryPaymentButton';
import { CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useStartOnlinePayment } from '@/features/feePayment/hooks/useOnlinePayment';
import type { FeeBalance } from '@/features/feePayment/types';
import { getErrorMessage } from '@/shared/utils/apiError';

const money = (v: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(v);
const PLANS = [{ n: 1, label: 'Single payment' }, { n: 2, label: 'Two payments' }, { n: 3, label: 'Three payments' }];

/** Pay this term's fee through Paystack: all at once, or in two or three parts (first part at least half). */
function PayForm({ balance }: { balance: FeeBalance }) {
  const start = useStartOnlinePayment();
  const expected = balance.expected ?? 0;
  const left = balance.balance ?? 0;
  const planChosen = balance.plan ?? null;
  const made = balance.paymentsMade ?? 0;
  const [plan, setPlan] = useState(1);
  const effective = planChosen ?? plan;
  const mustClear = effective === 1 || (planChosen !== null && made >= planChosen - 1);
  const minimum = made === 0 ? Math.ceil(expected / 2) : 1;
  const [amount, setAmount] = useState('');

  useEffect(() => { setAmount(String(mustClear ? left : minimum)); }, [mustClear, left, minimum, effective]);

  if (left <= 0) {
    return (
      <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800">
        You have paid your fees for this term in full. Thank you.
      </section>
    );
  }

  const pay = async () => {
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) return toast.error('Enter a valid amount.');
    try {
      const init = await start.mutateAsync({ termId: balance.termId, amount: value, instalments: planChosen ?? plan });
      window.location.href = init.authorizationUrl; // Paystack's secure checkout
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not start the payment.'));
    }
  };

  return (
    <section className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex items-start gap-3">
        <div className="rounded-lg bg-[#EEF2FF] p-2 text-[#2F5BEA]"><CreditCard size={20} /></div>
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-bold text-[#14213D]">Pay online</h2>
          <p className="mt-1 text-xs text-[#5B6475]">Balance to pay: <b className="text-[#14213D]">{money(left)}</b> of {money(expected)}.</p>

          {planChosen === null ? (
            <div className="mt-4">
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">How do you want to pay this term’s fee?</p>
              <div className="flex flex-wrap gap-2">
                {PLANS.map((p) => (
                  <button key={p.n} type="button" onClick={() => setPlan(p.n)} className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${plan === p.n ? 'border-[#2F5BEA] bg-[#EEF2FF] text-[#2F5BEA]' : 'border-[#E6E9F0] text-[#5B6475] hover:border-[#C9D1E3]'}`}>{p.label}</button>
                ))}
              </div>
            </div>
          ) : (
            <p className="mt-3 text-xs font-semibold text-[#5B6475]">Your plan: {PLANS[planChosen - 1].label.toLowerCase()} · this is payment {Math.min(made + 1, planChosen)} of {planChosen}.</p>
          )}

          <div className="mt-4 flex flex-wrap items-end gap-3">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#8A94A6]">Amount (₦)
              <input type="number" min={minimum} max={left} step="0.01" value={amount} readOnly={mustClear} onChange={(e) => setAmount(e.target.value)} className="mt-1.5 block h-10 w-48 rounded-lg border border-[#E6E9F0] px-3 text-sm font-semibold text-[#14213D] outline-none focus:border-[#2F5BEA] read-only:bg-[#F8F9FA]" />
            </label>
            <button type="button" onClick={pay} disabled={start.isPending} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2F5BEA] px-5 text-xs font-bold text-white transition hover:bg-[#2348c5] disabled:opacity-60">
              {start.isPending && <Loader2 size={14} className="animate-spin" />}Pay with Paystack
            </button>
          </div>
          <p className="mt-2 text-[11px] text-[#8A94A6]">
            {mustClear ? 'This payment clears your balance.' : `Your first payment must be at least half the fee (${money(minimum)}). The last payment must clear what is left.`}
          </p>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-[#8A94A6]"><ShieldCheck size={13} />You are taken to Paystack to pay securely. We never see your card details.</p>
        </div>
      </div>
    </section>
  );
}

function UnfinishedPayment() {
  const last = useQuery({
    queryKey: [...feePaymentKeys.all, 'unfinished'],
    queryFn: async () => (await axiosInstance.get<OnlinePaymentResult>(apiPath('/fees/online/unfinished'))).data,
  });
  if (!last.data?.reference) return null;
  return (
    <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
      <p>Your last payment of {money(last.data.amount)} was not completed.</p>
      <div className="flex gap-2">
        <Link href={`/student/fees/callback?reference=${last.data.reference}`} className="px-3 py-2 text-xs font-semibold">Check status</Link>
        <RetryPaymentButton reference={last.data.reference} />
      </div>
    </section>
  );
}

export default function PayOnlineCard({ balance }: { balance: FeeBalance }) {
  return (
    <div className="space-y-4">
      {(balance.balance ?? 0) > 0 && <UnfinishedPayment />}
      <PayForm balance={balance} />
    </div>
  );
}
