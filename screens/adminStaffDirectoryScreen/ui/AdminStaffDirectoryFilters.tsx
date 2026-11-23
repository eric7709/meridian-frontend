import { Search, ChevronDown } from 'lucide-react';

interface AdminStaffDirectoryFiltersProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  roleFilter: string;
  onRoleChange: (val: string) => void;
  deptFilter: string;
  onDeptChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
}

export default function AdminStaffDirectoryFilters({
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleChange,
  deptFilter,
  onDeptChange,
  statusFilter,
  onStatusChange,
}: AdminStaffDirectoryFiltersProps) {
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

      {/* Dropdowns */}
      <div className="flex flex-wrap items-center gap-2">
        
        {/* Department */}
        <div className="relative">
          <select 
            value={deptFilter}
            onChange={(e) => onDeptChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
          >
            <option>All Departments</option>
            <option>Sciences</option>
            <option>Languages</option>
            <option>Commercial</option>
            <option>Management</option>
            <option>Tech</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>

        {/* Role */}
        <div className="relative">
          <select 
            value={roleFilter}
            onChange={(e) => onRoleChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
          >
            <option>All Roles</option>
            <option>Teacher</option>
            <option>Admin</option>
            <option>IT Support</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>

        {/* Status */}
        <div className="relative">
          <select 
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="h-8 appearance-none rounded-lg border border-[#E6E9F0] bg-white pl-3 pr-8 text-[12px] font-semibold text-[#14213D] shadow-sm outline-none cursor-pointer hover:bg-slate-50"
          >
            <option>All Statuses</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
          </select>
          <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
        </div>

      </div>

    </div>
  );
}