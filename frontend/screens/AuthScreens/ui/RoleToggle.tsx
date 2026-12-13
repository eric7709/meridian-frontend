import { Role } from "@/features";

const BASE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'STUDENT', label: 'Student' },
  { value: 'TEACHER', label: 'Teacher' },
];

const ADMIN_OPTION: { value: Role; label: string } = {
  value: 'ADMIN',
  label: 'Admin',
};

interface RoleToggleProps {
  value: Role;
  onChange: (role: Role) => void;
  includeAdmin?: boolean;
}

export default function RoleToggle({ 
  value, 
  onChange, 
  includeAdmin = false 
}: RoleToggleProps) {
  const options = includeAdmin ? [...BASE_OPTIONS, ADMIN_OPTION] : BASE_OPTIONS;

  return (
    <div
      role="radiogroup"
      aria-label="Sign in as"
      className="flex gap-1 rounded-xl bg-[#EEF0F4] p-1"
    >
      {options.map((option) => {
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