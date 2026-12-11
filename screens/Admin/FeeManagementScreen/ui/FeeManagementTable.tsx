'use client';

import { AlertCircle, ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';

export interface FeePaymentRow {
  id: number;
  studentId?: number;
  studentName?: string;
  studentNo?: string;
  termId?: number;
  amount?: number | string;
  paidOn?: string;
  reference?: string;
  fee?: number | null;
  plan?: number | null;
  instalmentNo?: number;
  balanceAfter?: number | null;
}

interface TermOption { id: number; name: string; }
interface Props {
  rows: FeePaymentRow[];
  terms: TermOption[];
  isPending: boolean;
  isError: boolean;
  sortBy: string;
  sortDirection: string;
  onSort: (field: string) => void;
}

const money = (value: number) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 2 }).format(value || 0);

function SortButton({ field, label, activeField, direction, onSort }: { field: string; label: string; activeField: string; direction: string; onSort: (field: string) => void }) {
  return <button type="button" onClick={() => onSort(field)} className="group inline-flex items-center gap-1.5 text-left transition hover:text-[#14213D]">
    {label}
    {activeField === field ? (direction === 'asc' ? <ChevronUp size={12} className="text-[#2F5BEA]" /> : <ChevronDown size={12} className="text-[#2F5BEA]" />) : <ChevronsUpDown size={12} className="text-[#C9D1E3] group-hover:text-[#8A94A6]" />}
  </button>;
}

/** "Full payment", or "Payment 1 of 2" when the student chose to pay the term in parts. */
const partLabel = (row: FeePaymentRow) => {
  if (!row.instalmentNo) return '—';
  if (row.plan && row.plan > 1) return `Payment ${row.instalmentNo} of ${row.plan}`;
  return row.balanceAfter != null && row.balanceAfter > 0 ? `Part ${row.instalmentNo}` : 'Full payment';
};

export default function FeeManagementTable(props: Props) {
  if (props.isError) return <div className="flex items-center gap-2 p-6 text-xs text-amber-700"><AlertCircle size={16} />Payments could not be loaded. Confirm the Fees module is enabled.</div>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] text-left text-[12px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th className="px-5 py-3">Student</th><th className="px-3 py-3">Term</th>
            <th className="px-3 py-3"><SortButton field="amount" label="Amount" activeField={props.sortBy} direction={props.sortDirection} onSort={props.onSort} /></th>
            <th className="px-3 py-3"><SortButton field="paidOn" label="Payment date" activeField={props.sortBy} direction={props.sortDirection} onSort={props.onSort} /></th>
            <th className="px-3 py-3"><SortButton field="reference" label="Reference" activeField={props.sortBy} direction={props.sortDirection} onSort={props.onSort} /></th>
            <th className="px-3 py-3">Part payment</th><th className="px-3 py-3">Balance after</th>
            <th className="px-5 py-3 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {props.isPending ? <tr><td colSpan={8} className="p-10 text-center text-xs text-[#8A94A6]">Loading payment records…</td></tr> :
            props.rows.length ? props.rows.map(row => (
              <tr key={row.id} className="transition hover:bg-slate-50/60">
                <td className="px-5 py-3"><p className="font-semibold text-[#14213D]">{row.studentName || 'Student'}</p><p className="mt-0.5 text-[10px] text-[#8A94A6]">{row.studentNo || `Student ID ${row.studentId ?? '—'}`}</p></td>
                <td className="px-3 py-3 text-xs">{props.terms.find(term => term.id === row.termId)?.name || (row.termId ? `Term #${row.termId}` : '—')}</td>
                <td className="px-3 py-3 font-semibold text-[#14213D]">{money(Number(row.amount || 0))}</td>
                <td className="px-3 py-3">{row.paidOn || '—'}</td><td className="px-3 py-3 font-mono text-[11px]">{row.reference || '—'}</td>
                <td className="px-3 py-3 text-[11px] text-[#5B6475]">{partLabel(row)}</td>
                <td className="px-3 py-3 text-[12px] font-semibold text-[#14213D]">{row.balanceAfter == null ? '—' : money(row.balanceAfter)}</td>
                <td className="px-5 py-3 text-right"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${row.balanceAfter != null && row.balanceAfter > 0 ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{row.balanceAfter != null && row.balanceAfter > 0 ? 'Part paid' : 'Recorded'}</span></td>
              </tr>
            )) : <tr><td colSpan={8} className="p-10 text-center"><p className="text-xs font-semibold text-[#5B6475]">No payment records found</p><p className="mt-1 text-[11px] text-[#8A94A6]">Try changing your search or filters.</p></td></tr>}
        </tbody>
      </table>
    </div>
  );
}
