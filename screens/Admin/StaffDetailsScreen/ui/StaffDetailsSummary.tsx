'use client';

import type { StaffResponse } from '@/features/staff/types';
import { label } from '../utils';

export default function StaffDetailsSummary({ staff }: { staff: StaffResponse }) {
  const stats = [
    { title: 'Staff ID', value: staff.staffNo ?? '—', sub: 'Also the login username' },
    { title: 'Branch', value: staff.branchName ?? '—', sub: 'School branch' },
    { title: 'Role', value: label(staff.staffRole), sub: 'Access level' },
    { title: 'Department', value: staff.departmentName ?? '—', sub: staff.departmentName ? 'Assigned' : 'Not assigned' },
    { title: 'Employment', value: label(staff.employmentType), sub: 'Contract type' },
  ];

  return (
    <div className="grid grid-cols-1 divide-y divide-[#E6E9F0] rounded-xl border border-[#E6E9F0] bg-white shadow-sm sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
      {stats.map((stat) => (
        <div key={stat.title} className="p-4">
          <p className="text-[11px] font-medium text-[#5B6475]">{stat.title}</p>
          <p className="mt-1 truncate text-[16px] font-bold text-[#14213D]">{stat.value}</p>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">{stat.sub}</p>
        </div>
      ))}
    </div>
  );
}
