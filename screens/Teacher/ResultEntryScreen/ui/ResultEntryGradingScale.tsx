const GRADES = [
  { grade: 'A1', range: '70 – 100', style: 'bg-[#E8F5E9] text-[#2E7D32]' },
  { grade: 'B2', range: '60 – 69', style: 'bg-[#E3F2FD] text-[#1565C0]' },
  { grade: 'C3', range: '50 – 59', style: 'bg-[#FFF8E1] text-[#F57F17]' },
  { grade: 'D4', range: '45 – 49', style: 'bg-[#FFF3E0] text-[#E65100]' },
  { grade: 'E5', range: '40 – 44', style: 'bg-[#FFEBEE] text-[#C62828]' },
  { grade: 'F9', range: '0 – 39', style: 'bg-[#FFCDD2] text-[#B71C1C]' },
];

export default function ResultEntryGradingScale() {
  return (
    <div className="flex flex-col justify-center rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-3 text-[13px] font-bold text-[#14213D]">Grading scale</h2>
      <div className="grid grid-cols-3 gap-x-2 gap-y-2">
        {GRADES.map((g) => (
          <div key={g.grade} className="flex items-center gap-1.5">
            <span className={`flex h-6 w-7 shrink-0 items-center justify-center rounded text-[10px] font-bold ${g.style}`}>
              {g.grade}
            </span>
            <span className="text-[10px] font-medium text-[#5B6475]">{g.range}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
