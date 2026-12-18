'use client';

import { Search } from 'lucide-react';

interface DepartmentFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
}

export default function DepartmentFilters({ searchQuery, onSearchChange }: DepartmentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full lg:max-w-sm">
        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          Search
        </label>
        <div className="relative flex items-center">
          <Search size={14} className="absolute left-3 text-[#8A94A6]" />
          <input
            type="text"
            placeholder="Search by department name..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
        </div>
      </div>
    </div>
  );
}
