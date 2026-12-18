'use client';

import Link from 'next/link';
import { UserPlus } from 'lucide-react';

export default function AdministratorHeader() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#14213D]">Administrators</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">
            Manage administrator accounts. New branch admins and super administrators are registered with their full
            employment details.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/admin/staff/register"
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-[#2348c5]"
          >
            <UserPlus size={14} />
            Add Administrator
          </Link>
        </div>
      </div>
    </div>
  );
}
