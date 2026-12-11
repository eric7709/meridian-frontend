'use client';

import { Building2 } from 'lucide-react';

interface DepartmentDetailsHeaderProps {
  departmentName: string;
  headTeacher?: string;
}

export default function DepartmentDetailsHeader({ departmentName, headTeacher }: DepartmentDetailsHeaderProps) {
  return (
    <div className="flex items-center gap-3.5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#2F5BEA] to-[#1E3FA8] shadow-sm">
        <Building2 size={22} className="text-white" />
      </div>
      <div>
        <h1 className="text-[26px] font-bold tracking-tight text-[#14213D]">{departmentName}</h1>
        <p className="mt-1 text-[13px] text-[#5B6475]">
          Head of Department: {headTeacher ?? 'Not assigned'}
        </p>
      </div>
    </div>
  );
}
