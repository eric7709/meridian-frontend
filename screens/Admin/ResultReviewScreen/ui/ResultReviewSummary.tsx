import { BarChart3, TrendingDown, TrendingUp, UserCheck, Users } from 'lucide-react';
import { CARD, gradeFor } from '../utils';

interface ResultReviewSummaryProps {
  loading: boolean;
  total: number;
  marked: number;
  average: number | null;
  highest?: number;
  lowest?: number;
  passRate: number | null;
}

export default function ResultReviewSummary({
  loading,
  total,
  marked,
  average,
  highest,
  lowest,
  passRate,
}: ResultReviewSummaryProps) {
  const notMarked = Math.max(0, total - marked);
  const averageGrade = gradeFor(average);

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        icon={Users}
        tone="bg-[#EAF0FF] text-[#2F5BEA]"
        label="Students in class"
        value={loading ? '—' : total}
      />
      <StatCard
        icon={UserCheck}
        tone="bg-[#E8F5E9] text-[#2E7D32]"
        label="Scored"
        value={loading ? '—' : marked}
        hint={loading ? undefined : notMarked > 0 ? `${notMarked} not scored` : 'Everyone scored'}
      />
      <StatCard
        icon={BarChart3}
        tone="bg-[#FFF8E1] text-[#F57F17]"
        label="Class average"
        value={average == null ? '—' : average.toFixed(1)}
        badge={averageGrade ? { grade: averageGrade.grade, style: averageGrade.style } : null}
      />
      <div className={`${CARD} p-4`}>
        <p className="text-xs font-medium text-[#8A94A6]">Highest / Lowest</p>
        <div className="mt-2 flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-xl font-extrabold text-[#2E7D32]">
            <TrendingUp size={16} aria-hidden="true" />
            {highest ?? '—'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xl font-extrabold text-[#C62828]">
            <TrendingDown size={16} aria-hidden="true" />
            {lowest ?? '—'}
          </span>
        </div>
        {passRate !== null && <p className="mt-1 text-[11px] text-[#8A94A6]">{passRate}% pass rate</p>}
      </div>
    </section>
  );
}

function StatCard({
  icon: Icon,
  tone,
  label,
  value,
  hint,
  badge,
}: {
  icon: typeof Users;
  tone: string;
  label: string;
  value: string | number;
  hint?: string;
  badge?: { grade: string; style: string } | null;
}) {
  return (
    <div className={`${CARD} p-4`}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[#8A94A6]">{label}</p>
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${tone}`}>
          <Icon size={14} aria-hidden="true" />
        </span>
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <p className="text-2xl font-extrabold text-[#14213D]">{value}</p>
        {badge && <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${badge.style}`}>{badge.grade}</span>}
      </div>
      {hint && <p className="mt-1 text-[11px] text-[#8A94A6]">{hint}</p>}
    </div>
  );
}
