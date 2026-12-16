
'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Search, Check, Loader2 } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SearchableSelectProps {
  label: string;
  icon?: React.ReactNode;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  onSearch?: (text: string) => void;
  selectedText?: string;
  required?: boolean;
  error?: string;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  loading?: boolean;
  /** When set, a first option with this text is shown that clears the selection (e.g. "All teachers"). */
  clearLabel?: string;
  /** Keep the label for screen readers only (filter bars that already read clearly). */
  hideLabel?: boolean;
  /** Short filter-bar sized trigger instead of the full form-field one. */
  compact?: boolean;
  /** Minimum width (px) of the open list, so a narrow trigger doesn't squeeze its options. */
  dropdownMinWidth?: number;
}

export default function SearchableSelect({
  label,
  icon,
  options,
  value,
  onChange,
  placeholder = 'Select...',
  searchPlaceholder = 'Search...',
  onSearch,
  selectedText,
  required = false,
  error,
  page = 1,
  totalPages = 1,
  onPageChange,
  loading = false,
  clearLabel,
  hideLabel = false,
  compact = false,
  dropdownMinWidth,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        !containerRef.current?.contains(target) &&
        !dropdownRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const close = (event: Event) => {
      if (dropdownRef.current?.contains(event.target as Node)) return;
      setIsOpen(false);
    };

    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);

    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen]);

  const filtered = onSearch
    ? options
    : options.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase()),
      );

  const selectedLabel =
    options.find((o) => o.value === value && o.value)?.label ??
    (value ? selectedText : undefined);

  return (
    <div ref={containerRef} className="relative">
      <label className={hideLabel ? 'sr-only' : 'mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]'}>
        {icon}
        {label}
        {required && <span className="text-[#C62828]">*</span>}
      </label>

      <button
        type="button"
        disabled={loading}
        onClick={(event) => {
          if (!isOpen) {
            const rect = event.currentTarget.getBoundingClientRect();
            setSearch('');
            onSearch?.('');

            const dropdownHeight = Math.min(
              320,
              Math.max(112, options.length * 36 + 58),
            );

            const spaceBelow = window.innerHeight - rect.bottom;
            const top =
              spaceBelow >= dropdownHeight || rect.top < dropdownHeight
                ? rect.bottom + 4
                : Math.max(8, rect.top - dropdownHeight - 4);

            const width = Math.max(rect.width, dropdownMinWidth ?? 0);
            // Keep a wide list inside the viewport when the trigger sits near the right edge.
            const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));

            setDropdownPosition({
              top,
              left,
              width,
            });
          }

          setIsOpen(!isOpen);
        }}
        className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 outline-none transition disabled:cursor-wait disabled:opacity-70 ${
          compact ? 'h-8 gap-2 text-[12px] font-semibold shadow-sm' : 'h-10 text-[13px]'
        } ${
          error
            ? 'border-[#F4C7C3] ring-2 ring-[#F4C7C3]/30'
            : isOpen
              ? 'border-[#2F5BEA] ring-2 ring-[#2F5BEA]/20'
              : 'border-[#E6E9F0] hover:border-[#C9D1E3]'
        }`}
      >
        <span className={selectedLabel ? 'text-[#14213D]' : 'text-[#8A94A6]'}>
          {selectedLabel || (loading ? 'Loading...' : placeholder)}
        </span>

        {loading ? (
          <Loader2 size={14} className="animate-spin text-[#2F5BEA]" />
        ) : (
          <ChevronDown
            size={14}
            className={`text-[#8A94A6] transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        )}
      </button>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: 'fixed',
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
              zIndex: 10000,
            }}
            className="overflow-hidden rounded-lg border border-[#E6E9F0] bg-white shadow-xl"
          >
            <div className="relative border-b border-[#E6E9F0] p-2">
              <Search
                size={14}
                className="pointer-events-none absolute left-[22px] top-1/2 -translate-y-1/2 text-[#8A94A6]"
              />

              <input
                autoFocus
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  onSearch?.(e.target.value);
                }}
                placeholder={searchPlaceholder}
                style={{ border: '1px solid #EDF0F5' }}
                className="h-8 w-full rounded-md bg-[#F8F9FA] pl-9 pr-2 text-[12px] outline-none placeholder:text-[#A0A8B6] focus:bg-white focus:ring-2 focus:ring-[#2F5BEA]/15"
              />
            </div>

            <div className="max-h-48 overflow-y-auto overscroll-contain py-1">
              {loading ? (
                <div className="flex items-center justify-center gap-2 px-3 py-5 text-[12px] text-[#8A94A6]">
                  <Loader2 size={14} className="animate-spin text-[#2F5BEA]" />
                  Loading results...
                </div>
              ) : filtered.length === 0 && !(clearLabel && !search) ? (
                <div className="px-3 py-2 text-center text-[12px] text-[#8A94A6]">
                  No results found
                </div>
              ) : (
                [
                  ...(clearLabel && !search
                    ? [{ value: '', label: clearLabel, disabled: false }]
                    : []),
                  ...filtered,
                ].map((opt) => (
                  <button
                    key={opt.value || '__clear__'}
                    type="button"
                    disabled={opt.disabled || loading}
                    onClick={() => {
                      if (opt.disabled || loading) return;

                      onChange(opt.value);
                      setIsOpen(false);
                      setSearch('');
                      onSearch?.('');
                    }}
                    className={`flex w-full items-center justify-between px-3 py-2 text-left text-[12px] font-medium transition ${
                      opt.disabled
                        ? 'cursor-not-allowed bg-[#F8F9FA] text-[#AAB2C0]'
                        : value === opt.value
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

            {onPageChange && totalPages > 1 && (
              <div className="flex items-center justify-between gap-3 whitespace-nowrap border-t border-[#E6E9F0] px-3 py-2 text-[11px]">
                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() => onPageChange(page - 1)}
                  className="font-semibold text-[#2F5BEA] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-[#8A94A6]">
                  Page {page} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={page >= totalPages || loading}
                  onClick={() => onPageChange(page + 1)}
                  className="font-semibold text-[#2F5BEA] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>,
          document.body,
        )}

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
