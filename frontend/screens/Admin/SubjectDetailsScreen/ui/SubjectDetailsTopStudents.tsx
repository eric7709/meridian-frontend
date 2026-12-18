// screens/Admin/SubjectDetailsScreen/ui/SubjectDetailsTopStudents.tsx
'use client';

import { Trophy } from 'lucide-react';
import { TOP_STUDENTS } from '../utils/constants';

export default function SubjectDetailsTopStudents() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex shrink-0 items-center justify-between border-b border-[#E6E9F0] p-5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF8E1]">
            <Trophy size={14} className="text-[#F57F17]" />
          </div>
          <div>
            <h2 className="text-[14px] font-bold text-[#14213D]">Top performers</h2>
            <p className="mt-0.5 text-[11px] text-[#8A94A6]">Highest scores this term</p>
          </div>
        </div>
      </div>

      <div className="flex-1 divide-y divide-[#F0F2F5] overflow-y-auto">
        {TOP_STUDENTS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-3 p-4">
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${i === 0 ? 'bg-[#FFF8E1] text-[#F57F17]' : i === 1 ? 'bg-[#F0F2F5] text-[#5B6475]' : i === 2 ? 'bg-[#FFEBEE] text-[#C62828]' : 'bg-[#F8F9FA] text-[#8A94A6]'}`}>{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold text-[#14213D]">{s.name}</p>
              <p className="mt-0.5 text-[11px] text-[#8A94A6]">{s.className}</p>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-bold text-[#14213D]">{s.score}</p>
              <span className="inline-flex items-center rounded bg-[#E8F5E9] px-1.5 py-0.5 text-[10px] font-bold text-[#2E7D32]">{s.grade}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}