export default function StudentGradingScale() {
  const grades = [
    { grade: 'A1', range: '70 – 100', bg: 'bg-[#E8F5E9]', text: 'text-[#2E7D32]' },
    { grade: 'B2', range: '60 – 69', bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]' },
    { grade: 'C3', range: '50 – 59', bg: 'bg-[#FFF8E1]', text: 'text-[#F57F17]' },
    { grade: 'D4', range: '45 – 49', bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]' },
    { grade: 'E5', range: '40 – 44', bg: 'bg-[#FFEBEE]', text: 'text-[#C62828]' },
    { grade: 'F9', range: '0 – 39', bg: 'bg-[#FFCDD2]', text: 'text-[#B71C1C]' },
  ];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-bold text-[#14213D]">Grading scale</h2>
      
      {/* Reverted back to the 2-column grid */}
      <div className="grid grid-cols-2 gap-x-2 gap-y-3">
        {grades.map((g, i) => (
          <div 
            key={i} 
            className="flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-[#F8F9FA]"
          >
            <span className={`flex h-7 w-8 shrink-0 items-center justify-center rounded-md text-xs font-bold ${g.bg} ${g.text}`}>
              {g.grade}
            </span>
            <span className="text-[11px] font-medium text-[#5B6475]">{g.range}</span>
          </div>
        ))}
      </div>
    </div>
  );
}