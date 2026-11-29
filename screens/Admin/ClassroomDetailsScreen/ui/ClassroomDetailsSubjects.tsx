'use client';

import { SUBJECTS } from '../utils/constants';

export default function ClassroomDetailsSubjects() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Subject performance</h2>
        <span className="text-[11px] font-medium text-[#8A94A6]">First Term · 2026/27</span>
      </div>

      <div className="space-y-4">
        {SUBJECTS.map((s) => (
          <div key={s.name}>
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <div className="flex flex-col">
                <span className="font-semibold text-[#14213D]">{s.name}</span>
                <span className="text-[10px] text-[#8A94A6]">
                  {s.teacher} · {s.students} students
                </span>
              </div>
              <span className="font-bold text-[#14213D]">{s.avg}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
              <div
                className="h-full rounded-full bg-[#2F5BEA]"
                style={{ width: `${s.avg}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
