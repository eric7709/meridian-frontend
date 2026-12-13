'use client';

import Link from 'next/link';
import { ChevronDown, ChevronUp, ChevronsUpDown, FileText } from 'lucide-react';
import type { ResultSheetResponse } from '@/features/resultSheet/types';
import { PanelState } from '../../shared/ui/Panel';
import StatusBadge from '../../shared/ui/StatusBadge';
import { formatDate, termLabel } from '../../shared/utils/format';

interface UploadsTableProps {
  rows: ResultSheetResponse[];
  loading: boolean;
  sort: string;
  order: string;
  onSort: (key: string) => void;
}

function SortHeader({
  label,
  field,
  sort,
  order,
  onSort,
  className,
}: {
  label: string;
  field: string;
  sort: string;
  order: string;
  onSort: (key: string) => void;
  className: string;
}) {
  const active = sort === field;
  const Icon = active ? (order === 'asc' ? ChevronUp : ChevronDown) : ChevronsUpDown;
  return (
    <th
      scope="col"
      aria-sort={active ? (order === 'asc' ? 'ascending' : 'descending') : 'none'}
      className={className}
    >
      <button
        type="button"
        onClick={() => onSort(field)}
        className={`inline-flex items-center gap-1 uppercase tracking-wider transition hover:text-[#14213D] ${
          active ? 'text-[#14213D]' : ''
        }`}
      >
        {label}
        <Icon size={12} aria-hidden="true" />
      </button>
    </th>
  );
}

export default function UploadsTable({ rows, loading, sort, order, onSort }: UploadsTableProps) {
  if (loading) {
    return (
      <div className="pt-5">
        <PanelState kind="loading" rows={5} />
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <PanelState
        kind="empty"
        icon={FileText}
        title="No result sheets found"
        message="Sheets appear here once you start entering results for a subject."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold text-[#8A94A6]">
          <tr>
            <SortHeader label="Subject & class" field="subjectName" sort={sort} order={order} onSort={onSort} className="px-5 py-3" />
            <th scope="col" className="px-3 py-3 uppercase tracking-wider">Term</th>
            <SortHeader label="Submitted" field="submittedAt" sort={sort} order={order} onSort={onSort} className="px-3 py-3" />
            <SortHeader label="Status" field="status" sort={sort} order={order} onSort={onSort} className="px-3 py-3" />
            <th scope="col" className="px-5 py-3 text-right uppercase tracking-wider">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {rows.map((row) => (
            <tr key={row.id} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]">
                    <FileText size={14} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#14213D] transition-colors group-hover:text-[#2F5BEA]">
                      {row.subjectName || '—'}
                    </p>
                    <p className="text-[11px] text-[#8A94A6]">{row.className || '—'}</p>
                  </div>
                </div>
              </td>
              <td className="px-3 py-3 text-[12px]">
                <p className="font-medium text-[#14213D]">{termLabel(row.termName)}</p>
                <p className="text-[11px] text-[#8A94A6]">{row.sessionLabel || '—'}</p>
              </td>
              <td className="px-3 py-3 text-[12px]">
                {row.submittedAt ? formatDate(row.submittedAt) : <span className="text-[#8A94A6]">Not submitted</span>}
              </td>
              <td className="px-3 py-3">
                <StatusBadge status={row.status} />
              </td>
              <td className="px-5 py-3 text-right">
                <Link
                  href={`/teacher/result-details/${row.id}`}
                  className="text-[12px] font-bold text-[#2F5BEA] hover:underline"
                >
                  View details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
