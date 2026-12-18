'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCreateAcademicSession } from '@/features/academicSession/hooks/useCreateAcademicSession';
import { getErrorMessage } from '@/shared/utils/apiError';

interface Props {
  currentLabel?: string;
  currentStart?: string;
  currentEnd?: string;
}

const plusYear = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
};
const nextLabel = (label?: string, start?: string) => {
  const year = start ? new Date(start).getFullYear() + 1 : label ? Number(label.slice(0, 4)) + 1 : new Date().getFullYear();
  return `${year}/${year + 1}`;
};

/** Promotion needs a session to move students into. If none exists yet, create it right here. */
export default function PromoteNextSessionForm({ currentLabel, currentStart, currentEnd }: Props) {
  const create = useCreateAcademicSession();
  const [label, setLabel] = useState(nextLabel(currentLabel, currentStart));
  const [start, setStart] = useState(plusYear(currentStart));
  const [end, setEnd] = useState(plusYear(currentEnd));
  const cls = 'mt-1 h-9 w-full rounded-lg border border-[#E6E9F0] bg-white px-2.5 text-[12px] outline-none focus:border-[#2F5BEA]';

  const submit = async () => {
    if (!label.trim() || !start || !end) return toast.error('Enter the session label and both dates.');
    try {
      // not current: it becomes current when the next term is started in Settings
      await create.mutateAsync({ label: label.trim(), startDate: start, endDate: end, isCurrent: false });
      toast.success(`Session ${label.trim()} created.`);
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not create the session.'));
    }
  };

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
      <p className="text-[12px] font-semibold text-amber-900">There is no next session yet. Create it to continue.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className="text-[11px] font-bold text-[#14213D]">Session<input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="2027/2028" className={cls} /></label>
        <label className="text-[11px] font-bold text-[#14213D]">Starts<input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={cls} /></label>
        <label className="text-[11px] font-bold text-[#14213D]">Ends<input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className={cls} /></label>
      </div>
      <button type="button" onClick={submit} disabled={create.isPending} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-bold text-white disabled:opacity-60">
        {create.isPending && <Loader2 size={13} className="animate-spin" />}Create session
      </button>
    </div>
  );
}
