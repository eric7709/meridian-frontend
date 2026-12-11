'use client';

import { Search, ChevronDown } from 'lucide-react';

interface ClassroomFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  levelFilter: string;
  onLevelChange: (val: string) => void;
  departmentFilter: string;
  onDepartmentChange: (val: string) => void;
  departments: { id?: number; name?: string }[];
}

export default function ClassroomFilters({
  searchQuery,
  onSearchChange,
  levelFilter,
  onLevelChange,
  departmentFilter,
  onDepartmentChange,
  departments,
}: ClassroomFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex w-full max-w-sm items-center">
        <Search size={14} className="absolute left-3 text-[#8A94A6]" />
        <input
          type="text"
          placeholder="Search by class name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <select
            value={levelFilter}
            onChange={(e) => onLevelChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
          >
            <option>All Levels</option>
            <option>JSS1</option>
            <option>JSS2</option>
            <option>JSS3</option>
            <option>SS1</option>
            <option>SS2</option>
            <option>SS3</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>
        <div className="relative">
          <select value={departmentFilter} onChange={(e) => onDepartmentChange(e.target.value)} className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50">
            <option value="">All Departments</option>
            {departments.map((department) => <option key={department.id} value={String(department.id)}>{department.name}</option>)}
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>
      </div>
    </div>
  );
}
