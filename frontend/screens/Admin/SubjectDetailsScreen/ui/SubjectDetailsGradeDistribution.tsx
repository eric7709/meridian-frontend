// screens/Admin/SubjectDetailsScreen/ui/SubjectDetailsGradeDistribution.tsx
'use client';

import { GRADE_DISTRIBUTION } from '../utils/constants';

export default function SubjectDetailsGradeDistribution() {
  const total = GRADE_DISTRIBUTION.reduce((sum, g) => sum + g.count, 0);

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Grade distribution</h2>
        <span className="text-[11px] font-medium text-[#8A94A6]">
          First Term - {total} students
        </span>
      </div>

      <div className="space-y-3">
        {GRADE_DISTRIBUTION.map((g) => (
          <div key={g.grade}>
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center justify-center rounded px-1.5 py-0.5 text-[10px] font-bold text-white"
                  style={{ backgroundColor: g.color }}
                >
                  {g.grade}
                </span>
                <span className="text-[#5B6475]">{g.count} students</span>
              </div>
              <span className="font-semibold text-[#14213D]">{g.percent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0F2F5]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${g.percent}%`, backgroundColor: g.color }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            Pass rate (&ge;50)
          </p>
          <p className="mt-0.5 text-[16px] font-extrabold text-[#14213D]">92%</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
            Top grade
          </p>
          <p className="mt-0.5 text-[16px] font-extrabold text-[#2E7D32]">A1</p>
        </div>
      </div>
    </div>
  );
}