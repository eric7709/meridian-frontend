import { TrendingUp } from 'lucide-react';

export default function StudentAverageByTerm() {
  const data = [
    { label: '2026/27 · First Term', value: 78, isCurrent: true },
    { label: '2025/26 · Third Term', value: 77, isCurrent: false },
    { label: '2025/26 · Second Term', value: 74, isCurrent: false },
    { label: '2025/26 · First Term', value: 71, isCurrent: false },
  ];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-bold text-[#14213D]">Average by term</h2>
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#E8F5E9] text-[#2E7D32]">
          <TrendingUp size={14} />
        </div>
      </div>
      
      <div className="space-y-5">
        {data.map((item, i) => (
          <div key={i} className="group">
            <div className="mb-2 flex items-end justify-between">
              <span className={`text-xs font-medium ${item.isCurrent ? 'text-[#14213D]' : 'text-[#5B6475]'}`}>
                {item.label}
              </span>
              <span className={`text-sm font-extrabold ${item.isCurrent ? 'text-[#2F5BEA]' : 'text-[#8A94A6]'}`}>
                {item.value}%
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F4F5F7]">
              <div 
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  item.isCurrent 
                    ? 'bg-gradient-to-r from-[#2F5BEA] to-[#5C7CFA] shadow-[0_0_8px_rgba(47,91,234,0.4)]' 
                    : 'bg-[#C9D1E3] group-hover:bg-[#8A94A6]'
                }`}
                style={{ width: `${item.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}