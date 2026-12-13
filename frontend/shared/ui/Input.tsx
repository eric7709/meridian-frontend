'use client';

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import FieldWrapper from './FieldWrapper';
import { describedBy, fieldClass } from './fieldStyles';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { id, label, error, hint, leftIcon, rightIcon, className = '', ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <FieldWrapper id={inputId} label={label} error={error} hint={hint}>
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 flex -translate-y-1/2 text-[#5B6475]">
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(inputId, error, hint)}
          className={`h-12 ${fieldClass(Boolean(error))} ${
            leftIcon ? 'pl-11' : 'pl-3.5'
          } ${rightIcon ? 'pr-12' : 'pr-3.5'} ${className}`}
          {...rest}
        />

        {rightIcon && (
          <div className="absolute right-1 top-1/2 flex -translate-y-1/2 text-[#5B6475]">
            {rightIcon}
          </div>
        )}
      </div>
    </FieldWrapper>
  );
});

export default Input;
