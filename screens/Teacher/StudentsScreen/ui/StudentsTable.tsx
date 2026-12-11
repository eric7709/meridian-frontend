'use client';

import Link from 'next/link';
import { Users } from 'lucide-react';
import type { MyStudentRow } from '@/features/teachingAssignment/types';
import Avatar from '../../shared/ui/Avatar';
import { PanelState } from '../../shared/ui/Panel';

interface StudentsTableProps {
  students: MyStudentRow[];
  isLoading: boolean;
  isError: boolean;
}

export default function StudentsTable({ students, isLoading, isError }: StudentsTableProps) {
  if (isLoading) {
    return (
      <div className="pt-5">
        <PanelState kind="loading" rows={5} />
      </div>
    );
  }

  if (isError) {
    return <PanelState kind="error" title="Could not load your students" message="Refresh the page to try again." />;
  }

  if (students.length === 0) {
    return (
      <PanelState
        kind="empty"
        icon={Users}
        title="No students found"
        message="Try adjusting your search or filters."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[13px] text-[#5B6475]">
        <thead className="border-b border-[#E6E9F0] bg-white text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
          <tr>
            <th scope="col" className="px-5 py-3">Student</th>
            <th scope="col" className="px-3 py-3">Student ID</th>
            <th scope="col" className="px-3 py-3">Class</th>
            <th scope="col" className="px-3 py-3">Subject</th>
            <th scope="col" className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0F2F5]">
          {students.map((student) => (
            <tr key={`${student.studentId}-${student.subjectName}`} className="group transition hover:bg-slate-50/50">
              <td className="px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <Avatar name={student.studentName} />
                  <span className="font-semibold text-[#14213D] transition-colors group-hover:text-[#2F5BEA]">
                    {student.studentName ?? '—'}
                  </span>
                </div>
              </td>
              <td className="px-3 py-3 font-mono text-[12px]">{student.studentNo ?? '—'}</td>
              <td className="px-3 py-3">
                {student.className ? (
                  <span className="rounded bg-[#F4F5F7] px-1.5 py-0.5 text-[11px] font-semibold text-[#5B6475]">
                    {student.className}
                  </span>
                ) : (
                  '—'
                )}
              </td>
              <td className="px-3 py-3 text-[12px] font-medium text-[#14213D]">{student.subjectName ?? '—'}</td>
              <td className="px-5 py-3 text-right">
                {student.studentId ? (
                  <Link
                    href={`/teacher/student-result/${student.studentId}`}
                    className="text-[12px] font-bold text-[#2F5BEA] hover:underline"
                  >
                    View results
                  </Link>
                ) : (
                  '—'
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
