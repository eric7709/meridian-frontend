// shared/ui/SearchableSelect.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface SearchableSelectProps {
  label: string;
  icon?: React.ReactNode;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  required?: boolean;
  error?: string;
}

export default function SearchableSelect({
  label,
  icon,
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  required = false,
  error,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen]);

  const filtered = options.filter((opt) =>
    opt.label.toLowerCase().includes(search.toLowerCase()),
  );

  const selectedLabel = options.find((o) => o.value === value)?.label;

  return (
    <div ref={containerRef} className="relative">
      <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
        {icon}
        {label}
        {required && <span className="text-[#C62828]">*</span>}
      </label>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-10 w-full items-center justify-between rounded-lg border bg-white px-3 text-[13px] outline-none transition ${
          error
            ? 'border-[#F4C7C3] ring-2 ring-[#F4C7C3]/30'
            : isOpen
            ? 'border-[#2F5BEA] ring-2 ring-[#2F5BEA]/20'
            : 'border-[#E6E9F0] hover:border-[#C9D1E3]'
        }`}
      >
        <span className={selectedLabel ? 'text-[#14213D]' : 'text-[#8A94A6]'}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown
          size={14}
          className={`text-[#8A94A6] transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-lg">
          <div className="relative border-b border-[#E6E9F0] p-2">
            <Search
              size={14}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A94A6]"
            />
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-8 w-full rounded-md border border-[#E6E9F0] bg-[#F8F9FA] pl-8 pr-2 text-[12px] outline-none focus:border-[#2F5BEA]"
            />
          </div>

          <div className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <div className="px-3 py-2 text-center text-[12px] text-[#8A94A6]">
                No results found
              </div>
            ) : (
              filtered.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                    setSearch('');
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-[12px] font-medium transition ${
                    value === opt.value
                      ? 'bg-[#F0F4FF] text-[#2F5BEA]'
                      : 'text-[#14213D] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {opt.label}
                  {value === opt.value && (
                    <Check size={12} className="text-[#2F5BEA]" />
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}