'use client';

import Link from 'next/link';
import { ArrowRight, ClipboardEdit } from 'lucide-react';
import type { ResultSheetResponse } from '@/features/resultSheet/types';
import Panel, { PanelState } from '../../shared/ui/Panel';
import StatusBadge from '../../shared/ui/StatusBadge';
import { termLabel } from '../../shared/utils/format';

interface DashboardPendingProps {
  sheets: ResultSheetResponse[];
  isLoading: boolean;
  isError: boolean;
}

/** Drafts continue in the entry screen; returned sheets open the review page. */
const hrefFor = (sheet: ResultSheetResponse) =>
  sheet.status === 'DRAFT' && sheet.assignmentId
    ? `/teacher/upload-result/${sheet.assignmentId}`
    : `/teacher/result-details/${sheet.id}`;

export default function DashboardPending({ sheets, isLoading, isError }: DashboardPendingProps) {
  return (
    <Panel
      title="Needs your attention"
      subtitle="Drafts to finish and sheets sent back for changes"
      icon={ClipboardEdit}
      action={{ href: '/teacher/results', label: 'All results' }}
      flush
    >
      {isLoading ? (
        <PanelState kind="loading" rows={3} />
      ) : isError ? (
        <PanelState kind="error" title="Could not load your result sheets" />
      ) : sheets.length === 0 ? (
        <PanelState
          kind="empty"
          icon={ClipboardEdit}
          title="You're all caught up"
          message="No drafts or returned result sheets right now."
        />
      ) : (
        <ul className="divide-y divide-[#F0F2F5]">
          {sheets.map((sheet) => (
            <li key={sheet.id}>
              <Link
                href={hrefFor(sheet)}
                style={{ padding: '16px 24px' }}
                className="group flex items-center justify-between gap-3 transition hover:bg-slate-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2F5BEA]/40"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#14213D] group-hover:text-[#2F5BEA]">
                    {sheet.subjectName || 'Subject'} · {sheet.className || 'Class'}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#8A94A6]">
                    {termLabel(sheet.termName)} · {sheet.sessionLabel || 'Session'}
                  </p>
                  {sheet.status === 'REJECTED' && sheet.rejectionReason && (
                    <p className="mt-1 line-clamp-1 text-[11px] font-medium text-[#C62828]">
                      {sheet.rejectionReason}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <StatusBadge status={sheet.status} />
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="text-[#8A94A6] transition group-hover:translate-x-0.5 group-hover:text-[#2F5BEA]"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
