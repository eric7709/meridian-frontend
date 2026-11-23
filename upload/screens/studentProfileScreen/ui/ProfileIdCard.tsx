export default function ProfileIdCard() {
  return (
    <div className="flex flex-col items-center rounded-xl border border-[#E6E9F0] bg-white p-6 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      
      {/* Avatar Circle */}
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EEF2FF] text-2xl font-bold text-[#2F5BEA]">
        CO
      </div>
      
      {/* Student Info */}
      <h2 className="mt-4 text-base font-bold text-[#14213D]">Chioma Okafor</h2>
      <p className="mt-0.5 text-[12px] font-medium text-[#8A94A6]">
        SS2 A · STU/2026/014
      </p>
      
      {/* Status Badge */}
      <div className="mt-3">
        <span className="inline-flex items-center rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-bold text-[#2F5BEA]">
          Active
        </span>
      </div>
      
    </div>
  );
}