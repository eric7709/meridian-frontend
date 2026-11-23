import type { UserRole } from '../utils/authTypes';

const OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'student', label: 'Student' },
  { value: 'teacher', label: 'Teacher' },
];

interface RoleToggleProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
}

export default function RoleToggle({ value, onChange }: RoleToggleProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Sign in as"
      className="flex gap-1 rounded-xl bg-[#EEF0F4] p-1"
    >
      {OPTIONS.map((option) => {
        const active = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={`h-11 flex-1 rounded-[9px] text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA] ${
              active
                ? 'bg-white text-[#14213D] shadow-[0_1px_3px_rgba(20,33,61,0.15)]'
                : 'text-[#5B6475] hover:text-[#14213D]'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
