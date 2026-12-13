'use client';

import { useEffect, useState } from 'react';
import { CalendarPlus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useStartTerm, useTermPlan } from '@/features/term/hooks/useStartTerm';
import type { TermName } from '@/features/term/types';
import { getErrorMessage } from '@/shared/utils/apiError';

const TERM_LABEL: Record<TermName, string> = { FIRST: 'First term', SECOND: 'Second term', THIRD: 'Third term' };
const input = 'mt-1.5 h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-xs font-normal outline-none focus:border-[#2F5BEA]';

/**
 * Starts the next term. The term itself is never chosen: it follows First, Second, Third. A session is
 * only typed in after the third term, when the next term is First term of a new session. The label and
 * dates are suggested from the current session and can be changed.
 */
export default function StartNextTermCard() {
  const plan = useTermPlan();
  const start = useStartTerm();
  const [label, setLabel] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!plan.data?.needsNewSession) return;
    setLabel(plan.data.suggestedSessionLabel ?? '');
    setStartDate(plan.data.suggestedStartDate ?? '');
    setEndDate(plan.data.suggestedEndDate ?? '');
  }, [plan.data]);

  if (plan.isPending) return null;
  if (plan.isError || !plan.data) return <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">Could not work out the next term.</p>;

  const data = plan.data;
  const next = TERM_LABEL[data.nextTermName];
  const target = data.needsNewSession ? label || 'the new session' : data.targetSessionLabel ?? data.currentSessionLabel ?? 'the current session';

  const run = async () => {
    if (data.needsNewSession && (!label.trim() || !startDate || !endDate)) {
      toast.error('Enter the new session label and its start and end dates.');
      return;
    }
    try {
      await start.mutateAsync(data.needsNewSession ? { newSession: { label: label.trim(), startDate, endDate } } : {});
      toast.success(`${next} of ${target} has started.`);
      setConfirming(false);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not start the term.'));
    }
  };

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FA] p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-[#2F5BEA]"><CalendarPlus size={18} /></span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[14px] font-bold text-[#14213D]">Start next term</h3>
          <p className="mt-1 text-xs text-[#5B6475]">
            {data.currentTermName ? <>Now: <b>{TERM_LABEL[data.currentTermName]}</b>, {data.currentSessionLabel}. </> : 'No term is active. '}
            Next: <b>{next}</b>{data.needsNewSession ? ', which opens a new session.' : <> of {target}.</>}
          </p>

          {data.needsNewSession && (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <label className="text-xs font-bold text-[#14213D]">New session<input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="2027/2028" className={input} /></label>
              <label className="text-xs font-bold text-[#14213D]">Starts<input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={input} /></label>
              <label className="text-xs font-bold text-[#14213D]">Ends<input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={input} /></label>
            </div>
          )}

          <p className="mt-3 text-[11px] text-[#8A94A6]">
            The term before it is closed: teachers can no longer upload results for it and it is locked. Students keep seeing their old results.
          </p>

          <div className="mt-3 flex items-center gap-2">
            {confirming ? (
              <>
                <button type="button" onClick={run} disabled={start.isPending} className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white disabled:opacity-60">
                  {start.isPending && <Loader2 size={13} className="animate-spin" />}Yes, start {next}
                </button>
                <button type="button" onClick={() => setConfirming(false)} disabled={start.isPending} className="rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#5B6475]">Cancel</button>
              </>
            ) : (
              <button type="button" onClick={() => setConfirming(true)} className="rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white">Start {next}</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
