// screens/Admin/DepartmentScreen/ui/DepartmentFilters.tsx
'use client';

import { Search, ChevronDown, Users } from 'lucide-react';
import SearchableSelect, {
  type SelectOption,
} from '@/shared/ui/SearchableSelect';

// ───────────────────────────────────────────────────────────
// Teacher options — swap for API later
// ───────────────────────────────────────────────────────────
const TEACHERS: SelectOption[] = [
  { value: '',   label: 'All Heads' },
  { value: 't1', label: 'Mr. O. Adeyemi' },
  { value: 't2', label: 'Mrs. C. Belo' },
  { value: 't3', label: 'Mr. Eze' },
  { value: 't4', label: 'Ms. Nwosu' },
  { value: 't5', label: 'Mrs. Okoro' },
  { value: 't6', label: 'Mr. Ibrahim' },
];

interface DepartmentFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  headFilter: string;
  onHeadChange: (val: string) => void;
}

export default function DepartmentFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  headFilter,
  onHeadChange,
}: DepartmentFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 lg:flex-row lg:items-end lg:justify-between">
      {/* Search */}
      <div className="w-full lg:max-w-sm">
        <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          Search
        </label>
        <div className="relative flex items-center">
          <Search size={14} className="absolute left-3 text-[#8A94A6]" />
          <input
            type="text"
            placeholder="Search by department name or code..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-end gap-2">
        {/* Status — native select */}
        <div className="min-w-[140px]">
          <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            Status
          </label>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="h-9 w-full appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer transition hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            >
              <option>All Statuses</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]"
            />
          </div>
        </div>

        {/* Head of Department — searchable */}
        <div className="w-full sm:w-60">
          <SearchableSelect
            label="Head of Dept."
            icon={<Users size={12} className="text-[#2F5BEA]" />}
            options={TEACHERS}
            value={headFilter}
            onChange={onHeadChange}
            placeholder="All heads..."
            searchPlaceholder="Search by teacher name..."
          />
        </div>
      </div>
    </div>
  );
}