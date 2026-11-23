export default function ProfileHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E6E9F0] bg-white px-6 py-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)] sm:flex-row sm:items-center">
      <div>
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">
          Profile
        </h1>
        <p className="mt-0.5 text-[13px] text-[#5B6475]">
          Your personal and class details.
        </p>
      </div>

      {/* Info Pill indicating read-only access */}
      <div className="flex shrink-0 items-center gap-2 rounded-lg bg-[#F8F9FA] px-3.5 py-1.5 border border-[#E6E9F0]">
        <span className="text-[11px] font-semibold text-[#8A94A6] uppercase tracking-wider">
          Contact Admin to Edit
        </span>
      </div>
    </div>
  );
}