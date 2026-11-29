'use client';

import { DETAIL_TEACHERS } from '../utils/constants';

export default function DepartmentDetailsTeachers() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <h2 className="text-[14px] font-bold text-[#14213D]">Department teachers</h2>
        <span className="rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#5B6475]">
          {DETAIL_TEACHERS.length} members
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th className="px-5 py-3">Teacher</th>
              <th className="px-3 py-3">Subject</th>
              <th className="px-3 py-3 text-center">Classes</th>
              <th className="px-3 py-3 text-center">Students</th>
              <th className="px-5 py-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {DETAIL_TEACHERS.map((teacher) => (
              <tr key={teacher.id} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0F4FF] text-[11px] font-bold text-[#2F5BEA]">
                      {teacher.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                    </div>
                    <span className="font-semibold text-[#14213D]">{teacher.name}</span>
                  </div>
                </td>
                <td className="px-3 py-3 text-[12px] font-medium">{teacher.subject}</td>
                <td className="px-3 py-3 text-center font-semibold">{teacher.classes}</td>
                <td className="px-3 py-3 text-center">{teacher.students}</td>
                <td className="px-5 py-3 text-right">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      teacher.status === 'active'
                        ? 'bg-[#E8F5E9] text-[#2E7D32]'
                        : 'bg-[#FFF8E1] text-[#F57F17]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        teacher.status === 'active' ? 'bg-[#2E7D32]' : 'bg-[#F57F17]'
                      }`}
                    />
                    {teacher.status === 'active' ? 'Active' : 'On Leave'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
