'use client';

import type { ComponentType } from 'react';
import { Users, GraduationCap, Shield, CreditCard, TrendingUp, TrendingDown } from 'lucide-react';
import { useDashboardStats } from '@/features/dashboard/hooks/useDashboardStats';
import type { DashboardFilters } from '@/features/dashboard/types';

const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });

interface Stat {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: ComponentType<{ size?: number }>;
  iconBg: string;
}

interface Props {
  /** null until the default period is known; nothing is fetched before then */
  filters: DashboardFilters | null;
  sessionText: string;
}

export default function DashboardStats({ filters, sessionText }: Props) {
  const { data, isLoading, isError, isPlaceholderData } = useDashboardStats(filters ?? undefined, filters !== null);

  if (!filters || isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="animate-pulse rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
            <div className="h-3 w-1/3 rounded bg-[#E6E9F0]" />
            <div className="mt-3 h-7 w-1/2 rounded bg-[#E6E9F0]" />
            <div className="mt-3 h-3 w-2/3 rounded bg-[#E6E9F0]" />
          </div>
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return <p className="text-[12px] text-[#5B6475]">Couldn&apos;t load dashboard stats.</p>;
  }

  const { students, staff, fees, classes } = data;
  const hasDates = Boolean(filters.from || filters.to);
  const periodText = filters.sessionId !== 'all' ? sessionText : hasDates ? 'in date range' : 'all sessions';

  const stats: Stat[] = [
    {
      title: 'Total Students',
      value: students.total.toLocaleString(),
      trend: `+${students.newInCurrentSession.toLocaleString()} enrolled · ${periodText}`,
      trendUp: true,
      icon: GraduationCap,
      iconBg: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Total Staff',
      value: staff.total.toLocaleString(),
      trend: `${staff.onLeave} on leave${hasDates ? ' in range' : ' today'}`,
      trendUp: staff.onLeave === 0,
      icon: Shield,
      iconBg: 'bg-purple-50 text-purple-600',
    },
    ...(fees.enabled
      ? [
          {
            title: 'Fees Collected',
            value: `₦${compact.format(fees.collected)}`,
            trend:
              fees.percentOfTarget != null
                ? `${Math.round(fees.percentOfTarget)}% of target`
                : `${fees.payments} payments`,
            trendUp: true,
            icon: CreditCard,
            iconBg: 'bg-emerald-50 text-emerald-600',
          },
        ]
      : []),
    {
      title: 'Active Classes',
      value: classes.total.toLocaleString(),
      trend:
        classes.withoutFormTeacher === 0
          ? 'All teachers assigned'
          : `${classes.withoutFormTeacher} without a form teacher`,
      trendUp: classes.withoutFormTeacher === 0,
      icon: Users,
      iconBg: 'bg-amber-50 text-amber-600',
    },
  ];

  return (
    <div
      className={`grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 ${
        stats.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
      } ${isPlaceholderData ? 'opacity-60' : ''}`}
      aria-busy={isPlaceholderData}
    >
      {stats.map((stat) => (
        <div key={stat.title} className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-[#5B6475]">{stat.title}</p>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.iconBg}`}>
              <stat.icon size={16} />
            </div>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-[#14213D]">{stat.value}</p>
          <div className="mt-2 flex items-center gap-1">
            {stat.trendUp ? (
              <TrendingUp size={12} className="text-[#2E7D32]" />
            ) : (
              <TrendingDown size={12} className="text-[#C62828]" />
            )}
            <p className={`text-[11px] font-semibold ${stat.trendUp ? 'text-[#2E7D32]' : 'text-[#C62828]'}`}>
              {stat.trend}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}