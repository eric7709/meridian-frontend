'use client';

import { Banknote, Loader2, X } from 'lucide-react';
import StudentSearchSelect from '@/shared/ui/StudentSearchSelect';
import type { FormEvent } from 'react';
import type { FeeBalance } from '@/features/feePayment/types';

interface StudentOption { id: number; userFullName?: string; studentNo?: string; }
interface TermOption { id: number; name: string; sessionLabel?: string; }

interface Props {
  terms: TermOption[];
  studentId: string;
  termId: string;
  amount: string;
  paidOn: string;
  reference: string;
  isPending: boolean;
  balance?: FeeBalance;
  balanceLoading: boolean;
  plan: number;
  onPlanChange: (value: number) => void;
  onStudentChange: (value: string) => void;
  onTermChange: (value: string) => void;
  onAmountChange: (value: string) => void;
  onPaidOnChange: (value: string) => void;
  onReferenceChange: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const naira = (v: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(v);

const fieldClass =
  'mt-1.5 h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-xs font-normal text-[#14213D] outline-none transition focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/10';

export default function RecordFeePaymentForm(props: Props) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14213D]/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !props.isPending) props.onClose();
      }}
    >
      <form
        onSubmit={props.onSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="record-fee-payment-title"
        className="flex flex-col overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_20px_60px_rgba(20,33,61,0.2)]" style={{ width: '100%', maxWidth: 380, maxHeight: '85vh' }}
      >
        <div className="flex items-start gap-3 border-b border-[#E6E9F0] px-5 py-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2F5BEA]">
            <Banknote size={18} />
          </span>
          <div className="min-w-0">
            <h2 id="record-fee-payment-title" className="text-[15px] font-bold text-[#14213D]">
              Record payment
            </h2>
            <p className="mt-1 text-[12px] leading-5 text-[#8A94A6]">
              Record a cash or offline payment received from a parent at the school.
            </p>
          </div>
          <button
            type="button"
            onClick={props.onClose}
            disabled={props.isPending}
            aria-label="Close modal"
            className="ml-auto rounded-lg p-1.5 text-[#8A94A6] transition hover:bg-slate-100 hover:text-[#14213D] disabled:opacity-50"
          >
            <X size={17} />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <StudentSearchSelect label="Student" required placeholder="Select student" value={props.studentId} onChange={props.onStudentChange} />

            <label className="text-[12px] font-semibold text-[#5B6475]">
              Academic term
              <select required value={props.termId} onChange={e => props.onTermChange(e.target.value)} className={fieldClass}>
                <option value="">Select term</option>
                {props.terms.map(term => (
                  <option key={term.id} value={term.id}>
                    {term.name}{term.sessionLabel ? ` — ${term.sessionLabel}` : ''}
                  </option>
                ))}
              </select>
            </label>

            {props.studentId && props.termId && (
              <div className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-2.5 sm:col-span-2">
                {props.balanceLoading ? <p className="text-[11px] text-[#8A94A6]">Checking balance…</p> :
                  props.balance?.expected != null ? (() => {
                    const bal = props.balance;
                    const expected = bal.expected as number;
                    const balanceLeft = bal.balance ?? 0;
                    const planChosen = bal.plan ?? null;
                    const made = bal.paymentsMade ?? 0;
                    const plan = planChosen ?? props.plan;
                    const mustClear = planChosen !== null ? made >= planChosen - 1 : plan === 1;
                    const PLANS = [{ n: 1, label: 'Single payment' }, { n: 2, label: 'Two payments' }, { n: 3, label: 'Three payments' }];
                    return (
                      <div className="space-y-2.5 text-[12px]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[#5B6475]">Fee <b className="text-[#14213D]">{naira(expected)}</b> · Paid <b className="text-[#14213D]">{naira(bal.paid ?? 0)}</b> · Balance <b className="text-[#14213D]">{naira(balanceLeft)}</b></span>
                          {balanceLeft > 0 && <button type="button" onClick={() => props.onAmountChange(String(balanceLeft))} className="text-[11px] font-semibold text-[#2F5BEA] hover:underline">Pay full balance</button>}
                        </div>
                        {planChosen === null ? (
                          <div>
                            <p className="mb-1.5 text-[11px] font-semibold text-[#5B6475]">How will this term’s fee be paid?</p>
                            <div className="flex flex-wrap gap-2">
                              {PLANS.map((p) => (
                                <button key={p.n} type="button" onClick={() => props.onPlanChange(p.n)} className={`rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition ${props.plan === p.n ? 'border-[#2F5BEA] bg-[#EEF2FF] text-[#2F5BEA]' : 'border-[#E6E9F0] bg-white text-[#5B6475] hover:border-[#C9D1E3]'}`}>{p.label}</button>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="text-[11px] font-semibold text-[#5B6475]">Plan: {PLANS[planChosen - 1].label.toLowerCase()} · this is payment {Math.min(made + 1, planChosen)} of {planChosen}</p>
                        )}
                        <p className="text-[11px] text-[#8A94A6]">
                          {mustClear ? `This payment must clear the balance of ${naira(balanceLeft)}.`
                            : `The first payment must be at least half of the fee (${naira(expected / 2)}); the last payment must clear the balance.`}
                        </p>
                      </div>
                    );
                  })() : <p className="text-[11px] text-[#8A94A6]">No fee is set for this student’s class in this term, or they are not enrolled in its session. The payment will be recorded without a balance check.</p>}
              </div>
            )}

            <label className="text-[12px] font-semibold text-[#5B6475]">
              Amount received (₦)
              <input required min="0.01" max={props.balance?.balance ?? undefined} step="0.01" type="number" value={props.amount} onChange={e => props.onAmountChange(e.target.value)} placeholder="Enter amount" className={fieldClass} />
            </label>

            <label className="text-[12px] font-semibold text-[#5B6475]">
              Date received
              <input required type="date" value={props.paidOn} onChange={e => props.onPaidOnChange(e.target.value)} className={fieldClass} />
            </label>

            <label className="text-[12px] font-semibold text-[#5B6475] sm:col-span-2">
              Receipt / reference <span className="font-normal text-[#8A94A6]">(optional)</span>
              <input value={props.reference} onChange={e => props.onReferenceChange(e.target.value)} placeholder="Enter receipt number or leave blank to generate one" className={fieldClass} />
            </label>

            <div className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-2.5 sm:col-span-2">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-[#8A94A6]">Payment channel</p>
              <p className="mt-1 text-[12px] font-semibold text-[#14213D]">Cash / offline payment at school</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse justify-between gap-2 border-t border-[#E6E9F0] bg-white px-5 py-3 sm:flex-row sm:items-center">
          <p className="text-[10px] leading-4 text-[#8A94A6]">
            Part payments are fine; the balance updates after each one.
          </p>
          <div className="flex shrink-0 items-center justify-end gap-2">
            <button type="button" onClick={props.onClose} disabled={props.isPending} className="h-8 shrink-0 whitespace-nowrap rounded-lg border border-[#E6E9F0] bg-white px-3 text-[12px] font-semibold text-[#5B6475] transition hover:bg-slate-50 disabled:opacity-50">
              Cancel
            </button>
            <button disabled={props.isPending} className="inline-flex h-8 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2F5BEA] px-3.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5] disabled:cursor-not-allowed disabled:opacity-60">
              {props.isPending && <Loader2 size={13} className="animate-spin" />}
              Save payment
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
