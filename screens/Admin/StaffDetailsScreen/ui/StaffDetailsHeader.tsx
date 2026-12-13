'use client';

import type { StaffResponse } from '@/features/staff/types';
import { initials, label } from '../utils';

export default function StaffDetailsHeader({ staff }: { staff: StaffResponse }) {
  const name = staff.userFullName ?? 'Staff member';
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EAF0FF] text-[20px] font-extrabold text-[#1745A5]">
        {staff.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={staff.imageUrl} alt={`${name} photo`} className="h-full w-full object-cover" />
        ) : (
          initials(name)
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h1 className="text-[26px] font-bold tracking-tight text-[#14213D]">{name}</h1>
        <p className="mt-1 text-[13px] text-[#5B6475]">
          {staff.staffNo ?? '—'} · {label(staff.staffRole)}
        </p>
      </div>
      <span className="rounded-full bg-[#F4F6FB] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">
        {label(staff.employmentType)}
      </span>
    </div>
  );
}
