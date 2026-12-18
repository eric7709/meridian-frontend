'use client';

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BarChart3 } from 'lucide-react';
import Panel from '../../shared/ui/Panel';

export interface TermPoint {
  term: string;
  value: number;
}

export default function PerformanceChart({ data }: { data: TermPoint[] }) {
  const lastIndex = data.length - 1;
  return (
    <Panel title="Performance by term" subtitle="Average score out of 100" icon={BarChart3}>
      <div className="h-52 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 0, left: -25, bottom: 0 }} barCategoryGap="25%">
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
              formatter={(value) => [`${Number(value).toFixed(1)}`, 'Average']}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={48}>
              {data.map((entry, index) => (
                <Cell key={entry.term} fill={index === lastIndex ? '#2F5BEA' : '#C9D1E3'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}
