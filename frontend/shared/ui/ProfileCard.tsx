import type { ReactNode } from 'react';

interface Props {
  title: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

/** The white card every profile section sits in (student and admin profiles share it). */
export default function ProfileCard({ title, icon, action, children }: Props) {
  return (
    <section className="rounded-xl bg-white shadow-[0_2px_12px_rgba(20,33,61,0.035)]" style={{ border: '1px solid #E7ECF3' }}>
      <div className="flex items-center justify-between gap-3 px-5 py-4" style={{ borderBottom: '1px solid #EDF0F5' }}>
        <h2 className="flex items-center gap-2 text-[14px] font-bold text-[#14213D]">
          {icon && <span className="text-[#2F5BEA]">{icon}</span>}
          {title}
        </h2>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

/** Label above a value; an empty value shows "Not provided" so the grid never collapses. */
export function InfoRow({ label, value, wide }: { label: string; value?: ReactNode; wide?: boolean }) {
  return (
    <div style={wide ? { gridColumn: '1 / -1' } : undefined}>
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">{label}</p>
      <p className="mt-1 break-words text-[13px] font-semibold leading-5 text-[#14213D]">{value || <span className="font-normal text-[#A0A8B6]">Not provided</span>}</p>
    </div>
  );
}
