import Link from 'next/link';
import type { ComponentType, ReactNode } from 'react';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';

interface PanelProps {
  title: string;
  subtitle?: string;
  icon?: ComponentType<{ size?: number; className?: string }>;
  action?: { href: string; label: string };
  children: ReactNode;
  className?: string;
  /** Removes body padding so lists and tables can run edge to edge. */
  flush?: boolean;
}

export default function Panel({
  title,
  subtitle,
  icon: Icon,
  action,
  children,
  className = '',
  flush = false,
}: PanelProps) {
  return (
    <section
      className={`flex shrink-0 flex-col overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3" style={{ padding: '24px 24px 16px' }}>
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon && (
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F0F4FF] text-[#2F5BEA]">
              <Icon size={14} />
            </div>
          )}
          <div className="min-w-0">
            <h2 className="truncate text-[14px] font-bold text-[#14213D]">{title}</h2>
            {subtitle && <p className="text-[11px] font-medium text-[#8A94A6]">{subtitle}</p>}
          </div>
        </div>
        {action && (
          <Link
            href={action.href}
            className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-[#2F5BEA] hover:underline"
          >
            {action.label}
            <ArrowRight size={12} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="flex-1" style={flush ? undefined : { padding: '0 24px 24px' }}>
        {children}
      </div>
    </section>
  );
}

type StateKind = 'loading' | 'error' | 'empty';

interface PanelStateProps {
  kind: StateKind;
  title?: string;
  message?: string;
  icon?: ComponentType<{ size?: number; className?: string }>;
  rows?: number;
}

export function PanelState({ kind, title, message, icon: Icon, rows = 3 }: PanelStateProps) {
  if (kind === 'loading') {
    return (
      <div className="space-y-4" style={{ padding: '8px 24px 28px' }} aria-busy="true" aria-label="Loading">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex animate-pulse items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-[#E6E9F0]" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/2 rounded bg-[#E6E9F0]" />
              <div className="h-3 w-3/4 rounded bg-[#F0F2F5]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (kind === 'error') {
    return (
      <div role="alert" className="flex flex-col items-center text-center" style={{ padding: '32px 24px 44px' }}>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFEBEE] text-[#C62828]">
          <AlertCircle size={18} />
        </div>
        <p className="mt-3 text-[13px] font-semibold text-[#C62828]">{title ?? 'Could not load this'}</p>
        {message && <p className="mt-1 text-[12px] text-[#8A94A6]">{message}</p>}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center" style={{ padding: '32px 24px 44px' }}>
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0F4FF] text-[#2F5BEA]">
        {Icon ? <Icon size={18} /> : <Loader2 size={18} className="opacity-0" />}
      </div>
      <p className="mt-3 text-[13px] font-semibold text-[#14213D]">{title ?? 'Nothing here yet'}</p>
      {message && <p className="mt-1 max-w-xs text-[12px] text-[#8A94A6]">{message}</p>}
    </div>
  );
}
