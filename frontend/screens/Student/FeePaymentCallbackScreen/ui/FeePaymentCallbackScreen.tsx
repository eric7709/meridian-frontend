'use client';

import Link from 'next/link';
import RetryPaymentButton from '../../FeesScreen/ui/RetryPaymentButton';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Clock, Loader2, XCircle } from 'lucide-react';
import { useVerifyOnlinePayment } from '@/features/feePayment/hooks/useOnlinePayment';
import { getErrorMessage } from '@/shared/utils/apiError';

const money = (v: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(v);

/** Paystack sends the student back here with ?reference=…; the server confirms and records the payment. */
export default function FeePaymentCallbackScreen() {
  const params = useSearchParams();
  const reference = params.get('reference') || params.get('trxref');
  const result = useVerifyOnlinePayment(reference);
  const data = result.data;

  let icon = <Loader2 size={28} className="animate-spin text-[#2F5BEA]" />;
  let title = 'Confirming your payment…';
  let text = 'Please wait a moment. Do not close this page.';
  let tone = 'border-[#E6E9F0] bg-white';

  if (!reference) { icon = <XCircle size={28} className="text-red-600" />; title = 'No payment found'; text = 'This page needs a payment reference. Start the payment again from School Fees.'; }
  else if (result.isError) { icon = <XCircle size={28} className="text-red-600" />; title = 'Could not confirm the payment'; text = `${getErrorMessage(result.error, 'Something went wrong.')} If you were charged, contact the school with reference ${reference}.`; tone = 'border-red-200 bg-red-50'; }
  else if (data?.status === 'SUCCESS') { icon = <CheckCircle2 size={28} className="text-emerald-600" />; title = `${money(data.amount)} received`; text = data.message; tone = 'border-emerald-200 bg-emerald-50'; }
  else if (data?.status === 'FAILED') { icon = <XCircle size={28} className="text-red-600" />; title = 'Payment not completed'; text = data.message; tone = 'border-red-200 bg-red-50'; }
  else if (data) { icon = <Clock size={28} className="text-amber-600" />; title = 'Waiting for confirmation'; text = data.message; tone = 'border-amber-200 bg-amber-50'; }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Payment status</h1>
        <p className="mt-1 text-[13px] text-[#5B6475]">The result of your online school fee payment.</p>
      </div>
      <div className={`flex items-start gap-4 rounded-xl border p-6 ${tone}`}>
        {icon}
        <div>
          <p className="text-base font-bold text-[#14213D]">{title}</p>
          <p className="mt-1 text-sm text-[#5B6475]">{text}</p>
          {reference && <p className="mt-2 font-mono text-[11px] text-[#8A94A6]">Reference: {reference}</p>}
          <div className="mt-4 flex gap-2">
            <Link href="/student/fees" className="rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white">Back to School Fees</Link>
            {data?.status === 'FAILED' && <RetryPaymentButton reference={data.reference} />}
            {data?.status === 'PENDING' && <button onClick={() => result.refetch()} className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-xs font-semibold text-[#5B6475]">Check again</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
