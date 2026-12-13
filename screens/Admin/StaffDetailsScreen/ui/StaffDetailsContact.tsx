'use client';

import { Mail, Phone, Building2, CalendarDays } from 'lucide-react';
import type { StaffResponse } from '@/features/staff/types';
import { formatDate } from '../utils';

export default function StaffDetailsContact({ staff }: { staff: StaffResponse }) {
  const rows = [
    { icon: Mail, title: 'Email', value: staff.userEmail },
    { icon: Phone, title: 'Phone', value: staff.phone },
    { icon: Building2, title: 'Department', value: staff.departmentName },
    { icon: CalendarDays, title: 'Added', value: staff.createdAt ? formatDate(staff.createdAt) : undefined },
  ];

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <h2 className="mb-4 text-[14px] font-bold text-[#14213D]">Contact &amp; employment</h2>
      <dl className="space-y-3">
        {rows.map(({ icon: Icon, title, value }) => (
          <div key={title} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
            <Icon size={15} className="mt-0.5 shrink-0 text-[#2F5BEA]" />
            <div className="min-w-0">
              <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{title}</dt>
              <dd className="mt-0.5 break-words text-[13px] font-semibold text-slate-800">{value || 'Not provided'}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
