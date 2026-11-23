export default function ResultEntryForm() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      
      {/* Student Header */}
      <div className="mb-5 flex items-center justify-between border-b border-[#E6E9F0] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0E7FF] text-[13px] font-bold text-[#3730A3]">
            IN
          </div>
          <div>
            <h3 className="text-[14px] font-bold text-[#14213D]">Ifeanyi Nwa</h3>
            <p className="text-[11px] text-[#8A94A6]">STU/2026/052 · SS2 A</p>
          </div>
        </div>
        <span className="text-[10px] font-medium text-[#8A94A6]">Student 6 of 38</span>
      </div>

      {/* Input Fields */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[11px] font-bold text-[#14213D]">CA (out of 40)</label>
            <input 
              type="number" 
              placeholder="28"
              className="h-10 w-full rounded-md border border-[#E6E9F0] bg-white px-3 text-[14px] font-bold text-[#14213D] outline-none transition-all placeholder:text-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-bold text-[#14213D]">Exam (out of 60)</label>
            <input 
              type="number" 
              placeholder="40"
              className="h-10 w-full rounded-md border border-[#E6E9F0] bg-white px-3 text-[14px] font-bold text-[#14213D] outline-none transition-all placeholder:text-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>
        </div>

        {/* Calculated Result Box */}
        <div className="flex items-center justify-between rounded-lg bg-[#F8F9FA] p-3.5 border border-[#E6E9F0]">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-[#8A94A6]">Total</p>
            <p className="text-[20px] font-extrabold text-[#14213D]">68 <span className="text-[11px] font-medium text-[#8A94A6]">/ 100</span></p>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center justify-center rounded bg-[#E3F2FD] px-2 py-0.5 text-[11px] font-bold text-[#1565C0]">B2</span>
            <p className="mt-1 text-[11px] font-semibold text-[#5B6475]">Very good</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex items-center gap-2">
        <button className="flex-1 rounded-lg bg-[#2F5BEA] py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5]">
          Add & next student
        </button>
        <button className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50">
          Skip
        </button>
      </div>

    </div>
  );
}