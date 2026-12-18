// screens/Admin/SubjectDetailsScreen/ui/SubjectDetailsTeachers.tsx
'use client';

import { TEACHER_ASSIGNMENTS } from '../utils/constants';

export default function SubjectDetailsTeachers() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex shrink-0 items-center justify-between border-b border-[#E6E9F0] p-5">
        <div>
          <h2 className="text-[14px] font-bold text-[#14213D]">Teachers teaching this subject</h2>
          <p className="mt-0.5 text-[11px] text-[#8A94A6]">{TEACHER_ASSIGNMENTS.length} teachers this term</p>
        </div>
      </div>

      <div className="flex-1 divide-y divide-[#F0F2F5] overflow-y-auto">
        {TEACHER_ASSIGNMENTS.map((t) => (
          <div key={t.id} className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0F4FF] text-[12px] font-bold text-[#2F5BEA]">{t.initials}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#14213D]">{t.teacher}</p>
              <p className="mt-0.5 text-[11px] text-[#8A94A6]">{t.classes.join(', ')} - {t.students} students</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-bold text-[#14213D]">{t.avg}</p>
              <p className="text-[10px] font-medium text-[#8A94A6]">avg score</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}