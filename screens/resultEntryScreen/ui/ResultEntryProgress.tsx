// ResultEntryProgress.tsx
export default function ResultEntryProgress() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)] flex flex-col justify-center">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-extrabold text-[#14213D]">5</span>
          <span className="text-[13px] font-medium text-[#5B6475]">/ 38 students marked</span>
        </div>
        <span className="text-[11px] font-bold px-2 py-1 bg-[#FFF8E1] text-[#F57F17] rounded-md">33 remaining</span>
      </div>
      
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
        <div 
          className="h-full rounded-full bg-[#2F5BEA]" 
          style={{ width: `${(5/38)*100}%` }}
        ></div>
      </div>
    </div>
  );
}