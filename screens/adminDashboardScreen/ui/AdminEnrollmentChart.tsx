'use client';

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid,
  ResponsiveContainer, 
  Tooltip,
  Legend
} from 'recharts';

const data = [
  { year: '2021', boys: 400, girls: 420 },
  { year: '2022', boys: 450, girls: 460 },
  { year: '2023', boys: 480, girls: 510 },
  { year: '2024', boys: 510, girls: 550 },
  { year: '2025', boys: 580, girls: 600 },
  { year: '2026', boys: 620, girls: 628 },
];

export default function AdminEnrollmentChart() {
  return (
    <div className="h-full rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Enrollment Trends</h2>
          <p className="text-[11px] font-medium text-[#8A94A6]">Breakdown by gender over the last 6 years</p>
        </div>
        <select className="rounded-md border border-[#E6E9F0] bg-[#F8F9FA] px-2 py-1 text-[11px] font-semibold text-[#5B6475] outline-none">
          <option>Last 6 Years</option>
          <option>Last 3 Years</option>
        </select>
      </div>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={data} 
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
              wrapperStyle={{ fontSize: '11px', fontWeight: 600, color: '#5B6475', paddingTop: '10px' }}
            />
            <Bar dataKey="boys" name="Boys" fill="#2F5BEA" radius={[4, 4, 0, 0]} maxBarSize={32} />
            <Bar dataKey="girls" name="Girls" fill="#8B5CF6" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}