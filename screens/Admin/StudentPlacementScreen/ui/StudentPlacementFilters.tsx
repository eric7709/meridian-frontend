'use client';

import { Search, ChevronDown } from 'lucide-react';

interface StudentPlacementFiltersProps {
  searchQuery: string; onSearchChange: (v: string) => void;
  sessionFilter: string; onSessionChange: (v: string) => void;
  classFilter: string; onClassChange: (v: string) => void;
}

export default function StudentPlacementFilters({
  searchQuery, onSearchChange, sessionFilter, onSessionChange, classFilter, onClassChange,
}: StudentPlacementFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex w-full max-w-sm items-center">
        <Search size={14} className="absolute left-3 text-[#8A94A6]" />
        <input type="text" placeholder="Search by student name or number..." value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select value={sessionFilter} onChange={(e) => onSessionChange(e.target.value)} className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50">
            <option>All Sessions</option>
            <option>2026/2027</option>
            <option>2025/2026</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>
        <div className="relative">
          <select value={classFilter} onChange={(e) => onClassChange(e.target.value)} className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50">
            <option>All Classes</option>
            <option>JSS1 A</option><option>JSS1 B</option>
            <option>JSS2 A</option><option>JSS2 B</option>
            <option>JSS3 A</option>
            <option>SS1 A</option><option>SS1 B</option>
            <option>SS2 A</option><option>SS2 B</option>
            <option>SS3 A</option><option>SS3 B</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>
      </div>
    </div>
  );
}
