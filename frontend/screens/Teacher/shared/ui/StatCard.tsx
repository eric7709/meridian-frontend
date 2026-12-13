import type { ComponentType } from 'react';

export type StatTone = 'blue' | 'purple' | 'amber' | 'emerald' | 'rose';

const TONES: Record<StatTone, string> = {
  blue: 'bg-blue-50 text-blue-600',
  purple: 'bg-purple-50 text-purple-600',
  amber: 'bg-amber-50 text-amber-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  rose: 'bg-rose-50 text-rose-600',
};

interface StatCardProps {
  title: string;
  value: string | number;
  hint?: string;
  icon: ComponentType<{ size?: number }>;
  tone?: StatTone;
  /** Draws the value in the warning colour, for things that need action. */
  alert?: boolean;
  loading?: boolean;
}

export default function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone = 'blue',
  alert = false,
  loading = false,
}: StatCardProps) {
  if (loading) {
    return (
      <div className="animate-pulse rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
        <div className="h-3 w-1/3 rounded bg-[#E6E9F0]" />
        <div className="mt-3 h-7 w-1/2 rounded bg-[#E6E9F0]" />
        <div className="mt-3 h-3 w-2/3 rounded bg-[#E6E9F0]" />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-medium text-[#5B6475]">{title}</p>
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${TONES[tone]}`}>
          <Icon size={16} />
        </div>
      </div>
      <p className={`mt-2 text-2xl font-extrabold ${alert ? 'text-[#F57F17]' : 'text-[#14213D]'}`}>
        {value}
      </p>
      {hint && <p className="mt-1 text-[11px] font-medium text-[#8A94A6]">{hint}</p>}
    </div>
  );
}
