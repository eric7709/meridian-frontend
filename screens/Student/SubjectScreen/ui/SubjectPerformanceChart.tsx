'use client';

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer, 
  Cell,
  Tooltip
} from 'recharts';

export default function SubjectPerformanceChart() {
  const data = [
    { term: '2025/26 · T1', value: 64, isCurrent: false },
    { term: '2025/26 · T2', value: 76, isCurrent: false },
    { term: '2025/26 · T3', value: 82, isCurrent: false },
    { term: '2026/27 · T1', value: 86, isCurrent: true },
  ];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Performance by term</h2>
        <span className="text-[11px] font-medium text-[#8A94A6]">Total score out of 100</span>
      </div>
      
      {/* Recharts Container */}
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={data} 
            margin={{ top: 10, right: 0, left: -25, bottom: 0 }}
            barCategoryGap="25%"
          >
            {/* X Axis (Terms) */}
            <XAxis 
              dataKey="term" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#8A94A6', fontSize: 10, fontWeight: 500 }}
              dy={10}
            />
            
            {/* Y Axis (Scores) - Hidden but scales the data */}
            <YAxis 
              domain={[0, 100]} 
              axisLine={false} 
              tickLine={false} 
              tick={false} 
            />
            
            {/* Tooltip on hover */}
            <Tooltip 
              cursor={{ fill: '#F8F9FA' }}
              contentStyle={{ 
                borderRadius: '8px', 
                border: '1px solid #E6E9F0', 
                boxShadow: '0 4px 12px rgba(20,33,61,0.08)',
                fontSize: '12px',
                fontWeight: 600,
                color: '#14213D'
              }}
              itemStyle={{ color: '#2F5BEA' }}
            />
            
            {/* The Bars */}
            <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={48}>
              {data.map((entry, index) => (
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