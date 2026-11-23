'use client';

import {
  forwardRef,
  useId,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react';
import { ChevronDown } from 'lucide-react';
import FieldWrapper from './FieldWrapper';
import { describedBy, fieldClass } from './fieldStyles';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: SelectOption[];
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  leftIcon?: ReactNode;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    id,
    options,
    label,
    error,
    hint,
    placeholder,
    leftIcon,
    className = '',
    defaultValue,
    value,
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const isUncontrolled = value === undefined;

  return (
    <FieldWrapper id={selectId} label={label} error={error} hint={hint}>
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 flex -translate-y-1/2 text-[#5B6475]">
            {leftIcon}
          </span>
        )}

        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(selectId, error, hint)}
          value={value}
          defaultValue={isUncontrolled ? (defaultValue ?? '') : undefined}
          className={`h-12 appearance-none pr-11 ${fieldClass(Boolean(error))} ${
            leftIcon ? 'pl-11' : 'pl-3.5'
          } ${className}`}
          {...rest}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5B6475]"
        />
      </div>
    </FieldWrapper>
  );
});

export default Select;
