'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from 'recharts';
import { DETAIL_PERFORMANCE } from '../utils/constants';

export default function DepartmentDetailsPerformanceChart() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">
          Department average by term
        </h2>
        <span className="text-[11px] font-medium text-[#8A94A6]">Out of 100</span>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={DETAIL_PERFORMANCE}
            margin={{ top: 10, right: 0, left: -25, bottom: 0 }}
            barCategoryGap="25%"
          >
            <XAxis
              dataKey="term"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8A94A6', fontSize: 10, fontWeight: 500 }}
              dy={10}
            />
            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={false} />
            <Tooltip
              cursor={{ fill: '#F8F9FA' }}
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #E6E9F0',
                boxShadow: '0 4px 12px rgba(20,33,61,0.08)',
                fontSize: '12px',
                fontWeight: 600,
                color: '#14213D',
              }}
              itemStyle={{ color: '#2F5BEA' }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={48}>
              {DETAIL_PERFORMANCE.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.isCurrent ? '#2F5BEA' : '#C9D1E3'}
                  className="transition-colors duration-300 hover:opacity-80"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
