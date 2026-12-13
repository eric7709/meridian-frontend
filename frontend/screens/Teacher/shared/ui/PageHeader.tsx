import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  back?: { href: string; label: string };
}

export default function PageHeader({ title, description, badge, actions, back }: PageHeaderProps) {
  return (
    <header className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      {back && (
        <Link
          href={back.href}
          className="mb-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">{title}</h1>
            {badge}
          </div>
          {description && <p className="mt-1 text-[13px] text-[#5B6475]">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </header>
  );
}

export const primaryButton =
  'inline-flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40 disabled:cursor-not-allowed disabled:opacity-50';

export const secondaryButton =
  'inline-flex items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/40 disabled:cursor-not-allowed disabled:opacity-50';

export function CountBadge({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F6FB] px-2.5 py-0.5 text-[11px] font-bold text-[#2F5BEA]">
      {icon}
      {children}
    </span>
  );
}
