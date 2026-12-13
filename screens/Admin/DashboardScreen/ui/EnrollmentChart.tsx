'use client';

import { useState } from 'react';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { useEnrollmentTrends } from '@/features/dashboard/hooks/useEnrollmentTrends';

interface Props {
  /** Starting year of the selected session; its bars stay solid and the rest fade. */
  highlightYear?: number | null;
  sessionText?: string;
}

export default function EnrollmentChart({ highlightYear = null, sessionText }: Props) {
  // 6 or 3 from the dropdown; it is part of the query key, so switching refetches on its own
  const [years, setYears] = useState(6);
  const { data, isLoading, isError } = useEnrollmentTrends(years);

  const hasHighlight = highlightYear != null && (data ?? []).some((point) => point.year === highlightYear);
  const dim = (year: string) => (hasHighlight && Number(year) !== highlightYear ? 0.3 : 1);

  const chartData = (data ?? []).map((point) => ({
    year: String(point.year),
    boys: point.boys,
    girls: point.girls,
  }));

  return (
    <div className="h-full rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Enrollment Trends</h2>
          <p className="text-[11px] font-medium text-[#8A94A6]">
            Breakdown by gender over the last {years} years
            {hasHighlight && sessionText ? ` · highlighting ${sessionText}` : ''}
          </p>
        </div>
        <select
          value={years}
          onChange={(event) => setYears(Number(event.target.value))}
          className="rounded-md border border-[#E6E9F0] bg-[#F8F9FA] px-2 py-1 text-[11px] font-semibold text-[#5B6475] outline-none"
        >
          <option value={6}>Last 6 Years</option>
          <option value={3}>Last 3 Years</option>
        </select>
      </div>

      <div className="h-72 w-full">
        {isLoading ? (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-[11px] font-medium text-[#8A94A6]">Loading enrollment trends…</span>
          </div>
        ) : isError ? (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-[11px] font-semibold text-[#D14343]">
              Could not load enrollment trends
            </span>
          </div>
        ) : chartData.length === 0 ? (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-[11px] font-medium text-[#8A94A6]">
              No enrollment history yet
            </span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
              barGap={4}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F2F5" />
              <XAxis
                dataKey="year"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#8A94A6', fontSize: 10, fontWeight: 500 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#8A94A6', fontSize: 10, fontWeight: 500 }}
              />
              <Tooltip
                cursor={{ fill: '#F8F9FA' }}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #E6E9F0',
                  boxShadow: '0 4px 12px rgba(20,33,61,0.08)',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{
                  fontSize: '11px',
                  fontWeight: 600,
                  color: '#5B6475',
                  paddingTop: '10px',
                }}
              />
              <Bar dataKey="boys" name="Boys" fill="#2F5BEA" radius={[4, 4, 0, 0]} maxBarSize={32}>
                {chartData.map((row) => (
                  <Cell key={row.year} fill="#2F5BEA" fillOpacity={dim(row.year)} />
                ))}
              </Bar>
              <Bar dataKey="girls" name="Girls" fill="#8B5CF6" radius={[4, 4, 0, 0]} maxBarSize={32}>
                {chartData.map((row) => (
                  <Cell key={row.year} fill="#8B5CF6" fillOpacity={dim(row.year)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
