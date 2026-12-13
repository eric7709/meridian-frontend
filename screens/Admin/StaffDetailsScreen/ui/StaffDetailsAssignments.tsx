'use client';

import Link from 'next/link';
import type { TeachingAssignmentResponse } from '@/features/teachingAssignment/types';

export default function StaffDetailsAssignments({
  assignments,
  isLoading,
}: {
  assignments: TeachingAssignmentResponse[];
  isLoading?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] p-5">
        <h2 className="text-[14px] font-bold text-[#14213D]">Teaching assignments</h2>
        <span className="rounded-full bg-[#F4F6FB] px-2.5 py-1 text-[11px] font-bold text-[#5B6475]">
          {assignments.length}
        </span>
      </div>

      {isLoading ? (
        <p className="p-8 text-center text-[12px] text-[#8A94A6]">Loading assignments...</p>
      ) : assignments.length === 0 ? (
        <p className="p-8 text-center text-[12px] text-[#8A94A6]">No subjects or classes assigned yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] text-[#5B6475]">
            <thead className="bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th className="px-5 py-3">Subject</th>
                <th className="px-3 py-3">Code</th>
                <th className="px-5 py-3 text-right">Class</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {assignments.map((a) => (
                <tr key={a.id} className="transition hover:bg-slate-50/50">
                  <td className="px-5 py-3 font-semibold text-[#14213D]">
                    {a.subjectId ? (
                      <Link href={`/admin/subjects/${a.subjectId}`} className="hover:text-[#2F5BEA] hover:underline">
                        {a.subjectName ?? 'Subject'}
                      </Link>
                    ) : (
                      a.subjectName ?? 'Subject'
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded bg-[#F0F4FF] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2F5BEA]">
                      {a.subjectCode ?? '—'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right text-[12px]">
                    {a.classId ? (
                      <Link href={`/admin/classrooms/${a.classId}`} className="hover:text-[#2F5BEA] hover:underline">
                        {a.className ?? 'Class'}
                      </Link>
                    ) : (
                      a.className ?? '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
