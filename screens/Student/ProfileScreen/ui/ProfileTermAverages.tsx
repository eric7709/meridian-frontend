export default function ProfileTermAverages() {
  const averages = [
    { label: 'Third Term 2025/26', value: 77 },
    { label: 'Second Term 2025/26', value: 74 },
    { label: 'First Term 2025/26', value: 71 },
  ];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-4 text-[14px] font-bold text-[#14213D]">Term averages</h2>
      
      <div className="space-y-4">
        {averages.map((item, i) => (
          <div key={i}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#5B6475]">
                {item.label}
              </span>
              <span className="text-[12px] font-bold text-[#14213D]">
                {item.value}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
              <div 
                className="h-full rounded-full bg-[#2F5BEA]" 
                style={{ width: `${item.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}