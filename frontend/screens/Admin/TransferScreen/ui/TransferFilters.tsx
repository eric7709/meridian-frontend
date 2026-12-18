'use client';

import SearchInput from '@/shared/ui/SearchInput';
import type { ScreenTab } from '../utils';

const PLACEHOLDERS: Record<ScreenTab, string> = {
  students: 'Search students...',
  staff: 'Search staff...',
  history: 'Search name or branch...',
};

interface TransferFiltersProps {
  tab: ScreenTab;
  searchQuery: string;
  onTabChange: (tab: ScreenTab) => void;
  onSearchChange: (val: string) => void;
}

const TABS: { value: ScreenTab; label: string }[] = [
  { value: 'students', label: 'Students' },
  { value: 'staff', label: 'Staff' },
  { value: 'history', label: 'History' },
];

export default function TransferFilters({ tab, searchQuery, onTabChange, onSearchChange }: TransferFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:justify-between">
      <div role="tablist" aria-label="Transfer views" className="flex gap-1">
        {TABS.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={tab === item.value}
            onClick={() => onTabChange(item.value)}
            className={`rounded-lg px-4 py-2 text-[12px] font-bold transition ${
              tab === item.value ? 'bg-[#2F5BEA] text-white shadow-sm' : 'text-[#5B6475] hover:bg-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <SearchInput
        key={tab}
        value={searchQuery}
        onChange={onSearchChange}
        placeholder={PLACEHOLDERS[tab]}
        label="Search"
        className="sm:w-72"
      />
    </div>
  );
}
