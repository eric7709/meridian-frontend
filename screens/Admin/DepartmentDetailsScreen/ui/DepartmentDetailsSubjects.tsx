'use client';

import type { SubjectResponse } from '@/features/subject';

export default function DepartmentDetailsSubjects({
  subjects,
  isLoading,
}: {
  subjects: SubjectResponse[];
  isLoading?: boolean;
}) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[14px] font-bold text-[#14213D]">Subjects</h2>
        <span className="rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#5B6475]">
          {subjects.length}
        </span>
      </div>

      {isLoading ? (
        <p className="py-6 text-center text-[12px] text-[#8A94A6]">Loading subjects...</p>
      ) : subjects.length === 0 ? (
        <p className="py-6 text-center text-[12px] text-[#8A94A6]">No subjects linked to this department yet.</p>
      ) : (
        <ul className="divide-y divide-[#F0F2F5]">
          {subjects.map((s) => (
            <li key={s.id} className="flex items-center justify-between py-2.5 text-[13px]">
              <span className="font-medium text-[#14213D]">{s.name}</span>
              <span className="flex items-center gap-2">
                {s.level && (
                  <span className="rounded bg-[#F4F6FB] px-1.5 py-0.5 text-[10px] font-bold text-[#8A94A6]">{s.level}</span>
                )}
                <span className="rounded bg-[#F0F4FF] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">
                  {s.code}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
