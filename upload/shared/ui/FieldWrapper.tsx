import type { ReactNode } from 'react';

interface FieldWrapperProps {
  id: string;
  label?: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export default function FieldWrapper({
  id,
  label,
  error,
  hint,
  children,
}: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          id={`${id}-label`}
          htmlFor={id}
          className="text-[13px] font-semibold text-[#14213D]"
        >
          {label}
        </label>
      )}

      {children}

      {error ? (
        <p id={`${id}-error`} className="text-[13px] text-[#B42318]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[13px] text-[#5B6475]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
