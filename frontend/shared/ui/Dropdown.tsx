'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Check, ChevronDown } from 'lucide-react';
import FieldWrapper from './FieldWrapper';
import { describedBy, fieldClass } from './fieldStyles';

export interface DropdownOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface DropdownProps {
  options: DropdownOption[];
  value?: string;
  onChange: (value: string) => void;
  id?: string;
  label?: string;
  error?: string;
  hint?: string;
  placeholder?: string;
  leftIcon?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export default function Dropdown({
  options,
  value,
  onChange,
  id,
  label,
  error,
  hint,
  placeholder = 'Select an option',
  leftIcon,
  disabled = false,
  className = '',
}: DropdownProps) {
  const autoId = useId();
  const baseId = id ?? autoId;
  const listId = `${baseId}-list`;

  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = options.find((option) => option.value === value);
  const selectedIndex = options.findIndex((option) => option.value === value);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  const openList = () => {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    onChange(option.value);
    setOpen(false);
  };

  const move = (step: 1 | -1) => {
    let next = activeIndex;
    for (let i = 0; i < options.length; i += 1) {
      next = (next + step + options.length) % options.length;
      if (!options[next].disabled) break;
    }
    setActiveIndex(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (open) move(1);
        else openList();
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (open) move(-1);
        else openList();
        break;
      case 'Home':
        if (open) {
          event.preventDefault();
          setActiveIndex(0);
        }
        break;
      case 'End':
        if (open) {
          event.preventDefault();
          setActiveIndex(options.length - 1);
        }
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (open) choose(activeIndex);
        else openList();
        break;
      case 'Escape':
        if (open) {
          event.preventDefault();
          setOpen(false);
        }
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <FieldWrapper id={baseId} label={label} error={error} hint={hint}>
      <div ref={rootRef} className={`relative ${className}`}>
        <button
          id={baseId}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={label ? `${baseId}-label ${baseId}` : undefined}
          aria-activedescendant={open ? `${baseId}-opt-${activeIndex}` : undefined}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(baseId, error, hint)}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
          className={`flex h-12 items-center gap-2.5 px-3.5 text-left ${fieldClass(
            Boolean(error),
          )}`}
        >
          {(selected?.icon ?? leftIcon) && (
            <span className="flex text-[#5B6475]">
              {selected?.icon ?? leftIcon}
            </span>
          )}
          <span
            className={`flex-1 truncate ${selected ? '' : 'text-[#8B93A5]'}`}
          >
            {selected ? selected.label : placeholder}
          </span>
          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`text-[#5B6475] transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        {open && (
          <ul
            id={listId}
            role="listbox"
            aria-labelledby={label ? `${baseId}-label` : undefined}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-20 max-h-64 overflow-auto rounded-xl border border-[#E6E9F0] bg-white p-1.5 shadow-[0_10px_28px_rgba(20,33,61,0.12)]"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === activeIndex;

              return (
                <li
                  key={option.value}
                  id={`${baseId}-opt-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => choose(index)}
                  className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-3 text-[15px] ${
                    option.disabled
                      ? 'cursor-not-allowed text-[#8B93A5]'
                      : 'text-[#14213D]'
                  } ${isActive ? 'bg-[#E8EEFF]' : ''} ${
                    isSelected ? 'font-semibold' : ''
                  }`}
                >
                  {option.icon && (
                    <span className="flex text-[#5B6475]">{option.icon}</span>
                  )}
                  <span className="flex-1 truncate">{option.label}</span>
                  {isSelected && (
                    <Check size={18} className="text-[#2F5BEA]" aria-hidden="true" />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </FieldWrapper>
  );
}
