'use client';

import { Search } from 'lucide-react';

interface AnnouncementFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  audience: string;
  onAudienceChange: (value: string) => void;
}

export default function AnnouncementFilters({
  search,
  onSearchChange,
  audience,
  onAudienceChange,
}: AnnouncementFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-xs">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search title or message…"
          aria-label="Search announcements"
          className="h-9 w-full rounded-lg border border-[#E6E9F0] bg-white pl-8 pr-3 text-[12px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
        />
      </div>
      <select
        aria-label="Filter by audience"
        value={audience}
        onChange={(e) => onAudienceChange(e.target.value)}
        className="h-9 cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3 text-[12px] font-semibold text-[#14213D] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
      >
        <option value="">All audiences</option>
        <option value="ALL">Everyone</option>
        <option value="TEACHER">Teachers</option>
        <option value="STUDENT">Students</option>
        <option value="PREFECTS">Prefects only</option>
        <option value="CLASS_CAPTAINS">Class captains only</option>
        <option value="STUDENT_LEADERS">Class captains &amp; prefects</option>
        <option value="SPECIFIC">Specific people</option>
      </select>
    </div>
  );
}
