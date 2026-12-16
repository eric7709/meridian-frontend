'use client';

import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { CalendarDays, ChevronDown, RefreshCw, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import type { DashboardFilterControls, FilterOption } from '../utils/useDashboardFilters';

const control =
  'h-9 w-full rounded-lg border border-[#E6E9F0] bg-white text-[12px] font-semibold text-[#14213D] shadow-sm outline-none transition hover:bg-slate-50 focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/15 disabled:cursor-wait disabled:opacity-60';

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid min-w-[150px] flex-1 gap-1">
      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">{label}</span>
      {children}
    </label>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
  disabled,
}: {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <Field label={label}>
      <div className="relative">
        <select
          aria-label={label}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={`${control} appearance-none pl-3 pr-8`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
      </div>
    </Field>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#2F5BEA]">
      {children}
    </span>
  );
}

export default function DashboardHeader({ controls }: { controls: DashboardFilterControls }) {
  const client = useQueryClient();
  const fetching = useIsFetching() > 0;
  const { filters, loadingOptions } = controls;
  const disabled = !filters || loadingOptions;
  // Filters start tucked away; the panel slides open to its natural height.
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">Admin Overview</h1>
          <p className="mt-1 text-xs text-[#5B6475]">System-wide statistics, filtered by academic period.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowFilters((value) => !value)}
            aria-expanded={showFilters}
            aria-controls="dashboard-filters"
            className={`relative inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${showFilters ? 'border-[#C9D6FB] bg-[#EEF2FF] text-[#2F5BEA]' : 'border-[#E6E9F0] bg-white text-[#14213D] hover:bg-slate-50'}`}
          >
            <SlidersHorizontal size={14} />
            Filters
            {!controls.isDefault && <span aria-label="Filters changed" className="h-2 w-2 rounded-full bg-[#2F5BEA]" />}
            <ChevronDown size={13} className={`transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => void client.invalidateQueries()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#14213D] transition hover:bg-slate-50"
          >
            <RefreshCw size={14} className={fetching ? 'animate-spin' : ''} />
            Refresh data
          </button>
        </div>
      </div>

      <div
        id="dashboard-filters"
        inert={!showFilters}
        aria-hidden={!showFilters}
        className="grid transition-[grid-template-rows,opacity] duration-300 ease-in-out"
        style={{ gridTemplateRows: showFilters ? '1fr' : '0fr', opacity: showFilters ? 1 : 0 }}
      >
      <div className="min-h-0 overflow-hidden">
      <div className="border-t border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:px-5">
        <div className="flex flex-nowrap items-end gap-3 overflow-x-auto pb-1">
          <SelectField
            label="Session"
            value={filters?.sessionId ?? 'all'}
            options={controls.sessionOptions}
            onChange={controls.setSession}
            disabled={disabled}
          />
          <SelectField
            label="Term"
            value={filters?.termId ?? 'all'}
            options={controls.termOptions}
            onChange={controls.setTerm}
            disabled={disabled}
          />
          <Field label="From">
            <input
              type="date"
              aria-label="From date"
              value={filters?.from ?? ''}
              max={filters?.to || undefined}
              disabled={disabled}
              onChange={(event) => controls.setFrom(event.target.value)}
              className={`${control} px-2.5`}
            />
          </Field>
          <Field label="To">
            <input
              type="date"
              aria-label="To date"
              value={filters?.to ?? ''}
              min={filters?.from || undefined}
              disabled={disabled}
              onChange={(event) => controls.setTo(event.target.value)}
              className={`${control} px-2.5`}
            />
          </Field>
          <button
            type="button"
            onClick={controls.reset}
            disabled={disabled || controls.isDefault}
            title="Back to the current session and term"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 text-[12px] font-semibold text-[#2F5BEA] transition hover:bg-[#EEF2FF] disabled:cursor-default disabled:text-[#A0A8B6] disabled:hover:bg-transparent"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Showing</span>
          {filters ? (
            <>
              <Chip>{controls.sessionText}</Chip>
              <Chip>{controls.termText}</Chip>
              {controls.hasDates ? (
                <Chip>
                  <CalendarDays size={12} />
                  {controls.dateText}
                  <button
                    type="button"
                    onClick={controls.clearDates}
                    aria-label="Clear date range"
                    className="ml-0.5 rounded-full p-0.5 transition hover:bg-[#2F5BEA]/10"
                  >
                    <X size={11} />
                  </button>
                </Chip>
              ) : (
                <span className="text-[11px] font-medium text-[#8A94A6]">any date</span>
              )}
            </>
          ) : (
            <span className="text-[11px] font-medium text-[#8A94A6]">Loading current session…</span>
          )}
        </div>
      </div>
      </div>
      </div>
    </div>
  );
}