'use client';

import { CLASS_PERFORMANCE } from '../utils/constants';

export default function SubjectDetailsClasses() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Class performance</h2>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">Average score per class - this term</p>
        </div>
        <span className="rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#5B6475]">{CLASS_PERFORMANCE.length} classes</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-[13px] text-[#5B6475]">
          <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            <tr>
              <th className="px-5 py-3">Class</th>
              <th className="px-3 py-3">Teacher</th>
              <th className="px-3 py-3 text-center">Students</th>
              <th className="px-3 py-3 text-center">Average</th>
              <th className="px-3 py-3 text-center">Grade</th>
              <th className="px-5 py-3 text-right">Pass rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F2F5]">
            {CLASS_PERFORMANCE.map((row) => (
              <tr key={row.className} className="transition hover:bg-slate-50/50">
                <td className="px-5 py-3 font-semibold text-[#14213D]">{row.className}</td>
                <td className="px-3 py-3 text-[12px]">{row.teacher}</td>
                <td className="px-3 py-3 text-center">{row.students}</td>
                <td className="px-3 py-3 text-center font-bold text-[#14213D]">{row.avg}</td>
                <td className="px-3 py-3 text-center">
                  <span className={`inline-flex items-center justify-center rounded px-2 py-0.5 text-[11px] font-bold ${row.grade === 'A1' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#E3F2FD] text-[#1565C0]'}`}>{row.grade}</span>
                </td>
                <td className="px-5 py-3 text-right font-semibold text-[#14213D]">{row.passRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
