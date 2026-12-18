'use client';

import type { StaffResponse } from '@/features/staff';

const initials = (name?: string) =>
  (name ?? '').split(' ').filter(Boolean).map((n) => n[0]).slice(0, 2).join('').toUpperCase();

export default function DepartmentDetailsTeachers({
  teachers,
  isLoading,
}: {
  teachers: StaffResponse[];
  isLoading?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <h2 className="text-[14px] font-bold text-[#14213D]">Department staff</h2>
        <span className="rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#5B6475]">
          {teachers.length} members
        </span>
      </div>

      {isLoading ? (
        <p className="p-8 text-center text-[12px] text-[#8A94A6]">Loading staff...</p>
      ) : teachers.length === 0 ? (
        <p className="p-8 text-center text-[12px] text-[#8A94A6]">No staff assigned to this department yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] text-[#5B6475]">
            <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th className="px-5 py-3">Staff</th>
                <th className="px-3 py-3">Role</th>
                <th className="px-5 py-3 text-right">Employment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {teachers.map((t) => (
                <tr key={t.id} className="transition hover:bg-slate-50/50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0F4FF] text-[11px] font-bold text-[#2F5BEA]">
                        {initials(t.userFullName)}
                      </div>
                      <div>
                        <p className="font-semibold text-[#14213D]">{t.userFullName ?? '—'}</p>
                        <p className="text-[10px] text-[#8A94A6]">{t.staffNo}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[12px] font-medium">{(t.staffRole ?? '').replace('_', ' ')}</td>
                  <td className="px-5 py-3 text-right text-[12px]">{(t.employmentType ?? '').replace('_', ' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
