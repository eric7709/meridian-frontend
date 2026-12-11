export default function AdminProfileHeader() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">My Profile</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">Your account, your role at the school and a quick view of how the school is doing.</p>
        </div>
      </div>
    </div>
  );
}
