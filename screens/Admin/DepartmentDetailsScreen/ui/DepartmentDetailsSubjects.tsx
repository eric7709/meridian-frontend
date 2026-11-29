'use client';

import { DETAIL_SUBJECTS } from '../utils/constants';

export default function DepartmentDetailsSubjects() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Subject performance</h2>
        <span className="text-[11px] font-medium text-[#8A94A6]">First Term · 2026/27</span>
      </div>

      <div className="space-y-5">
        {DETAIL_SUBJECTS.map((subject) => (
          <div key={subject.name}>
            <div className="mb-1.5 flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-2">
                <span className="font-medium text-[#5B6475]">{subject.name}</span>
                <span className="rounded bg-[#F4F6FB] px-1.5 py-0.5 text-[10px] font-bold text-[#8A94A6]">
                  {subject.students}
                </span>
              </div>
              <span className="font-bold text-[#14213D]">{subject.avg}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
              <div
                className="h-full rounded-full bg-[#2F5BEA]"
                style={{ width: `${subject.avg}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            Department average
          </p>
          <p className="text-xl font-extrabold text-[#14213D]">
            78.4
            <span className="text-[12px] font-medium text-[#8A94A6]"> / 100</span>
          </p>
        </div>
        <div className="text-right">
          <p className="inline-flex items-center justify-center rounded bg-[#E3F2FD] px-2 py-0.5 text-[11px] font-bold text-[#1565C0]">
            B2
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#8A94A6]">Very good</p>
        </div>
      </div>
    </div>
  );
}
