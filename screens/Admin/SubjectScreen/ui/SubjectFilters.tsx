'use client';

import { Search, ChevronDown } from 'lucide-react';

interface SubjectFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  levelFilter: string;
  onLevelChange: (val: string) => void;
  departmentFilter: string;
  departments: { id?: number; name?: string }[];
  onDepartmentChange: (val: string) => void;
}

export default function SubjectFilters({
  searchQuery,
  onSearchChange,
  levelFilter,
  onLevelChange,
  departmentFilter,
  departments,
  onDepartmentChange,
}: SubjectFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full lg:max-w-sm">
        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Search</label>
        <div className="relative flex items-center">
          <Search size={14} className="absolute left-3 text-[#8A94A6]" />
          <input
            type="text"
            placeholder="Search by name or code..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <label className="min-w-[160px] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          Department
          <select value={departmentFilter} onChange={(e) => onDepartmentChange(e.target.value)} className="mt-1 block h-9 w-full cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3 text-[12px] font-semibold normal-case text-[#14213D] shadow-sm outline-none">
            <option value="">All Departments</option>
            {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </label>
        <div className="min-w-[140px]">
          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Level</label>
          <div className="relative">
            <select
              value={levelFilter}
              onChange={(e) => onLevelChange(e.target.value)}
              className="h-9 w-full appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
            >
              <option>All Levels</option>
              <option>JSS</option>
              <option>SS</option>
              <option>ALL</option>
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
          </div>
        </div>

      </div>
    </div>
  );
}
