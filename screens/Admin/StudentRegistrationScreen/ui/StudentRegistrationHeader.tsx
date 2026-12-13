'use client';

import Link from 'next/link';
import { ChevronLeft, UserPlus, UserRoundPen } from 'lucide-react';

export default function StudentRegistrationHeader({ isEditing = false }: { isEditing?: boolean }) {
  return (
    <div className="space-y-4">
      <Link href="/admin/students" className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#2F5BEA] hover:underline">
        <ChevronLeft size={14} />
        Back to students
      </Link>
      <div className="flex items-center gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#2F5BEA] to-[#1E3FA8] shadow-sm">
          {isEditing ? <UserRoundPen size={22} className="text-white" /> : <UserPlus size={22} className="text-white" />}
        </div>
        <div>
          <h1 className="text-[26px] font-bold tracking-tight text-[#14213D]">{isEditing ? 'Update Student Details' : 'Register New Student'}</h1>
          <p className="mt-1 text-[13px] text-[#5B6475]">{isEditing ? 'Update the student and guardian information below. Their admission number and class placement are managed separately.' : 'Fill in the form below. The admission number is generated automatically and the login password is emailed to the student. Class placement is done separately.'}</p>
        </div>
      </div>
    </div>
  );
}
