'use client';

import { ChevronDown, Search, X } from 'lucide-react';

interface Option { id: number; label: string; }
interface Props {
  total: number;
  search: string;
  sessionId: string;
  termId: string;
  classId: string;
  minPaidOn: string;
  maxPaidOn: string;
  sessions: Option[];
  terms: Option[];
  classes: Option[];
  onChange: (updates: Record<string, string | null>) => void;
}

const selectClass = 'h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none transition cursor-pointer hover:bg-slate-50 focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/10';
const dateClass = 'h-8 rounded-lg border border-[#E6E9F0] bg-white px-2.5 text-[12px] font-medium text-[#14213D] shadow-sm outline-none transition focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/10';

function SelectWrap({ children }: { children: React.ReactNode }) {
  return <div className="relative">{children}<ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" /></div>;
}

export default function FeeManagementFilters({
  total, search, sessionId, termId, classId, minPaidOn, maxPaidOn,
  sessions, terms, classes, onChange,
}: Props) {
  const active = [sessionId, termId, classId, minPaidOn, maxPaidOn].some(Boolean);

  const clear = () => onChange({
    sessionId: 'all',
    termId: 'all',
    classId: null,
    minPaidOn: null,
    maxPaidOn: null,
  });

  return (
    <div className="border-b border-[#E6E9F0] bg-[#F8F9FA] p-4">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-[#14213D]">Payment records</h2>
            <p className="mt-0.5 text-[11px] text-[#8A94A6]">Choose an academic period and collection range.</p>
          </div>
          <span className="text-[11px] font-medium text-[#8A94A6]">{total.toLocaleString()} records</span>
        </div>

        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex w-full lg:max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
            <input
              value={search}
              onChange={e => onChange({ q: e.target.value || null })}
              placeholder="Search payment reference..."
              className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SelectWrap>
              <select aria-label="Academic session" value={sessionId} onChange={e => onChange({ sessionId: e.target.value, termId: 'all' })} className={`${selectClass} min-w-[145px]`}>
                <option value="all">All Sessions</option>
                {sessions.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </SelectWrap>
            <SelectWrap>
              <select aria-label="Term" value={termId} onChange={e => onChange({ termId: e.target.value || 'all' })} className={`${selectClass} min-w-[130px]`}>
                <option value="all">All Terms</option>
                {terms.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </SelectWrap>
            <SelectWrap>
              <select aria-label="Class or section" value={classId} onChange={e => onChange({ classId: e.target.value || null })} className={`${selectClass} min-w-[140px]`}>
                <option value="">All Classes</option>
                {classes.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </SelectWrap>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#E6E9F0] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-wide text-[#8A94A6]">Payment date</span>
            <input aria-label="Payment date from" type="date" value={minPaidOn} onChange={e => onChange({ minPaidOn: e.target.value || null })} className={`${dateClass} w-[145px]`} />
            <span className="text-[11px] text-[#A0A8B6]">to</span>
            <input aria-label="Payment date to" type="date" value={maxPaidOn} onChange={e => onChange({ maxPaidOn: e.target.value || null })} className={`${dateClass} w-[145px]`} />
          </div>
          <div className="flex items-center justify-end gap-3">
            {active && <button type="button" onClick={clear} className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-[11px] font-semibold text-[#2F5BEA] transition hover:bg-[#EEF2FF]"><X size={13} />Reset filters</button>}
            <span className="text-[11px] font-medium text-[#8A94A6]">{total.toLocaleString()} records</span>
          </div>
        </div>
      </div>
    </div>
  );
}
