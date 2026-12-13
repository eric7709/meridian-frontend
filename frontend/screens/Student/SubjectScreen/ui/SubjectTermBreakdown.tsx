export default function SubjectTermBreakdown() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">First Term · 2026/27</h2>
      </div>

      <div className="space-y-5">
        {/* Continuous Assessment */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-[12px]">
            <span className="font-medium text-[#5B6475]">Continuous assessment</span>
            <span className="font-bold text-[#14213D]">34 / 40</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
            <div className="h-full rounded-full bg-[#2F5BEA]" style={{ width: `${(34/40)*100}%` }}></div>
          </div>
        </div>

        {/* Exam */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-[12px]">
            <span className="font-medium text-[#5B6475]">Exam</span>
            <span className="font-bold text-[#14213D]">52 / 60</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
            <div className="h-full rounded-full bg-[#2F5BEA]" style={{ width: `${(52/60)*100}%` }}></div>
          </div>
        </div>
      </div>

      {/* Total Box */}
      <div className="mt-6 flex items-center justify-between rounded-lg bg-[#F8F9FA] p-4 border border-[#E6E9F0]">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Total</p>
          <p className="text-xl font-extrabold text-[#14213D]">86 <span className="text-[12px] font-medium text-[#8A94A6]">/ 100</span></p>
        </div>
        <div className="text-right">
          <p className="inline-flex items-center justify-center rounded bg-[#E8F5E9] px-2 py-0.5 text-[11px] font-bold text-[#2E7D32]">A1</p>
          <p className="mt-1 text-[11px] font-medium text-[#8A94A6]">Excellent</p>
        </div>
      </div>
    </div>
  );
}