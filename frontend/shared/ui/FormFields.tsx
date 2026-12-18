'use client';

import { useId } from 'react';
import { ChevronDown } from 'lucide-react';

const base =
  'h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-[#14213D] outline-none transition focus-visible:ring-2';
const ok = 'border-[#DDE2EC] hover:border-[#B9C2D6] focus-visible:border-[#2F5BEA] focus-visible:ring-[#2F5BEA]/25';
const bad = 'border-[#C62828] focus-visible:border-[#C62828] focus-visible:ring-[#C62828]/20';

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function FieldShell({ id, label, error, required, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-medium text-[#5B6475]">
        {label}
        {required && <span aria-hidden="true" className="text-[#C62828]"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-[11px] font-medium text-[#C62828]">
          {error}
        </p>
      )}
    </div>
  );
}

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  autoFocus?: boolean;
  disabled?: boolean;
}

export function TextField({ label, value, onChange, error, required, placeholder, maxLength, autoFocus, disabled }: TextFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} required={required}>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        autoFocus={autoFocus}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${base} ${error ? bad : ok} disabled:cursor-not-allowed disabled:bg-[#F4F6FA] disabled:text-[#7A8495] disabled:hover:border-[#DDE2EC]`}
      />
    </FieldShell>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export function SelectField({ label, value, onChange, options, placeholder, error, required, disabled }: SelectFieldProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} required={required}>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} cursor-pointer appearance-none pr-9 ${error ? bad : ok} disabled:cursor-not-allowed disabled:bg-[#F4F6FA] disabled:text-[#7A8495]`}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown size={15} aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
      </div>
    </FieldShell>
  );
}
