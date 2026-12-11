import type { ReactNode } from 'react';

interface Props {
  icon: ReactNode;
  title: string;
  description: string;
  /** Sits on the right of the title row, e.g. the "Add parent / guardian" button. */
  action?: ReactNode;
  children: ReactNode;
}

export default function RegistrationSection({ icon, title, description, action, children }: Props) {
  return (
    <section className="rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-[#E6E9F0] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]">{icon}</div>
          <div>
            <h2 className="text-[15px] font-bold text-[#14213D]">{title}</h2>
            <p className="mt-0.5 text-[12px] text-[#8A94A6]">{description}</p>
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
