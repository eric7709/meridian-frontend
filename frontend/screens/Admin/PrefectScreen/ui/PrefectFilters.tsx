'use client';

import { ChevronDown } from 'lucide-react';
import SearchInput from '@/shared/ui/SearchInput';

const SELECT =
  'h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/30';

interface PrefectFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sectionFilter: string;
  onSectionChange: (value: string) => void;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  showStatus: boolean;
}

export default function PrefectFilters({
  searchQuery,
  onSearchChange,
  sectionFilter,
  onSectionChange,
  statusFilter,
  onStatusChange,
  showStatus,
}: PrefectFiltersProps) {
  return (
    <div className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4">
      <SearchInput
        value={searchQuery}
        onChange={onSearchChange}
        placeholder="Search by post or student name…"
        label="Search prefect posts"
        className="min-w-[220px] flex-1 sm:max-w-sm"
      />

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select aria-label="Section" value={sectionFilter} onChange={(e) => onSectionChange(e.target.value)} className={SELECT}>
            <option>All Sections</option>
            <option>Senior</option>
            <option>Junior</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>

        {showStatus && (
          <div className="relative">
            <select aria-label="Status" value={statusFilter} onChange={(e) => onStatusChange(e.target.value)} className={SELECT}>
              <option>All Statuses</option>
              <option>Assigned</option>
              <option>Vacant</option>
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
          </div>
        )}
      </div>
    </div>
  );
}
