import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Download, XCircle } from 'lucide-react';
import type { ResultSheetResponse } from '@/features/resultSheet/types';
import { CARD, STATUS_STYLE } from '../utils';

interface ResultReviewHeaderProps {
  sheet?: ResultSheetResponse;
  pending: boolean;
  canApprove: boolean;
  exporting: boolean;
  approving: boolean;
  busy: boolean;
  onExport: () => void;
  onApprove: () => void;
  onToggleReject: () => void;
}

export default function ResultReviewHeader({
  sheet,
  pending,
  canApprove,
  exporting,
  approving,
  busy,
  onExport,
  onApprove,
  onToggleReject,
}: ResultReviewHeaderProps) {
  const status = String(sheet?.status ?? '');
  const chips = [
    sheet?.termName ? String(sheet.termName) : 'Term',
    sheet?.sessionLabel || 'Session',
    sheet?.teacherName ? `Teacher: ${sheet.teacherName}` : null,
    sheet?.code,
  ].filter(Boolean) as string[];

  return (
    <>
      <Link
        href={pending ? '/admin/results/pending' : '/admin/results'}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2F5BEA] hover:underline"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        {pending ? 'Back to pending results' : 'Back to all results'}
      </Link>

      <section className={`${CARD} p-5`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-extrabold text-[#14213D]">
                {sheet?.subjectName || 'Result review'}
                <span className="mx-2 text-[#C5CBD6]">·</span>
                {sheet?.className || ''}
              </h1>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                  STATUS_STYLE[status] ?? 'bg-[#F4F6FB] text-[#5B6475]'
                }`}
              >
                {status || 'Loading'}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium text-[#5B6475]">
              {chips.map((chip) => (
                <span key={chip} className="rounded-md bg-[#F4F6FB] px-2 py-1">
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onExport}
              disabled={!sheet || exporting}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#14213D] transition hover:bg-[#F8F9FA] disabled:opacity-50"
            >
              <Download size={14} aria-hidden="true" />
              {exporting ? 'Preparing…' : 'Download results'}
            </button>
            {pending && (
              <>
                <button
                  type="button"
                  onClick={onApprove}
                  disabled={busy || !canApprove}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2E7D32] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#256628] disabled:opacity-50"
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  {approving ? 'Approving…' : 'Approve'}
                </button>
                <button
                  type="button"
                  onClick={onToggleReject}
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C62828] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#a82020] disabled:opacity-50"
                >
                  <XCircle size={14} aria-hidden="true" />
                  Reject
                </button>
              </>
            )}
          </div>
        </div>

        {status === 'REJECTED' && sheet?.rejectionReason && (
          <p className="mt-4 rounded-lg bg-[#FFEBEE] p-3 text-xs text-[#C62828]">
            <span className="font-bold">Rejected: </span>
            {sheet.rejectionReason}
          </p>
        )}
      </section>
    </>
  );
}
