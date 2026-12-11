import type { ReactNode } from 'react';

interface Props {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

export default function RegistrationField({ label, required, error, hint, className, children }: Props) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
        {label} {required && <span className="text-[#C62828]">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-[11px] text-[#8A94A6]">{hint}</p>}
      {error && <p className="mt-1 text-[11px] text-[#C62828]">{error}</p>}
    </div>
  );
}
