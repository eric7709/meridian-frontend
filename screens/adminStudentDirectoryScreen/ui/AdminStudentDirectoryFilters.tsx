import { Search, ChevronDown, Filter } from 'lucide-react';

interface AdminStudentDirectoryFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  classFilter: string;
  onClassChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
}

export default function AdminStudentDirectoryFilters({
  searchQuery,
  onSearchChange,
  classFilter,
  onClassChange,
  statusFilter,
  onStatusChange,
}: AdminStudentDirectoryFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] p-4 sm:flex-row sm:items-center sm:justify-between bg-[#F8F9FA]">
      
      {/* Search Bar */}
      <div className="relative flex w-full max-w-sm items-center">
        <Search size={14} className="absolute left-3 text-[#8A94A6]" />
        <input 
          type="text" 
          placeholder="Search by name, ID, or email..." 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-9 pr-4 text-[12px] text-[#14213D] outline-none transition-all placeholder:text-[#8A94A6] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        
        {/* Class Filter */}
        <div className="relative">
          <select 
            value={classFilter}
            onChange={(e) => onClassChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
          >
            <option>All Classes</option>
            <option>SS1 A</option>
            <option>SS1 B</option>
            <option>SS2 A</option>
            <option>SS2 B</option>
            <option>SS3 A</option>
            <option>SS3 B</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>

        {/* Status Filter */}
        <div className="relative">
          <select 
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Suspended</option>
            <option>Graduated</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>

        <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E9F0] bg-white text-[#5B6475] shadow-sm transition hover:bg-slate-50">
          <Filter size={14} />
        </button>
      </div>

    </div>
  );
}