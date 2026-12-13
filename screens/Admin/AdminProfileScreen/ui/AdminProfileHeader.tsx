import { UserRound, ShieldCheck } from 'lucide-react';

export default function AdminProfileHeader() {
  return (
    <header
      className="rounded-xl bg-white px-5 py-4 shadow-[0_2px_12px_rgba(20,33,61,0.045)] sm:px-6"
      style={{ border: '1px solid #E7ECF3' }}
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#F3F6FF] px-3 py-1 text-[10px] font-bold tracking-wide text-[#2F5BEA]">
            <UserRound size={13} /> ACCOUNT CENTRE
          </div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">My Profile</h1>
          <p className="mt-1 text-[12px] text-[#667085]">Manage your personal account details and view your role within the school.</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#F8FAFC] px-3 py-2 text-[11px] font-semibold text-[#667085]">
          <ShieldCheck size={15} className="text-[#2F5BEA]" /> Private account information
        </div>
      </div>
    </header>
  );
}
