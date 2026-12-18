'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import ClassCaptains from './ClassCaptains';
import { useGetClassRoom } from '@/features/classroom/hooks/useGetClassRoom';
import { useSearchStudents } from '@/features/student/hooks/useSearchStudents';
import { useSearchTeachingAssignments } from '@/features/teachingAssignment/hooks/useSearchTeachingAssignments';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';

export default function ClassroomDetailsScreen() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const classroom = useGetClassRoom(id);
  const students = useSearchStudents({ currentClassId: id, page: 1, limit: 100 });
  const assignments = useSearchTeachingAssignments({ classRoomId: id, page: 1, limit: 100 });
  const sessions = useSearchAcademicSessions({ page: 1, limit: 100 });
  const currentSession = sessions.data?.data.find((session) => session.isCurrent);

  return (
    <div className="space-y-4 font-sans text-slate-800">
      <Link href="/admin/classrooms" className="text-xs font-bold text-[#2F5BEA]">← Back to classrooms</Link>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-xl font-extrabold text-[#14213D]">{classroom.data?.name || 'Classroom details'}</h1>
        <p className="mt-1 text-xs text-[#8A94A6]">
          {classroom.data?.level || '—'} · {classroom.data?.sessionLabel || currentSession?.label || 'Session not set'} · Form teacher: {classroom.data?.formTeacherName || 'Not assigned'}
        </p>
        {classroom.error && <p role="alert" className="mt-3 text-xs text-red-600">{(classroom.error as Error).message}</p>}
      </section>

      {/* Keep class leadership immediately below the class heading for quick access. */}
      <ClassCaptains classId={id} />

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-[#8A94A6]">Students in this class</p>
          <p className="mt-1 text-2xl font-extrabold text-[#14213D]">{students.data?.total ?? '—'}</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-[#8A94A6]">Teaching assignments</p>
          <p className="mt-1 text-2xl font-extrabold text-[#14213D]">{assignments.data?.total ?? '—'}</p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="border-b border-[#F0F2F5] px-5 py-4"><h2 className="text-sm font-bold text-[#14213D]">Enrolled students</h2></div>
        {students.isLoading ? <p className="p-6 text-sm text-slate-500">Loading students…</p>
          : !students.data?.data.length ? <p className="p-6 text-sm text-slate-500">No students currently belong to this class.</p>
            : <div className="divide-y divide-[#F0F2F5]">
              {students.data.data.map((student) => (
                <Link key={student.id} href={`/admin/students/${student.id}`} className="flex cursor-pointer items-center justify-between px-5 py-4 transition-colors hover:bg-[#F6F8FF] focus-visible:bg-[#F6F8FF]">
                  <div><p className="text-xs font-semibold text-[#14213D]">{student.userFullName || 'Student'}</p><p className="mt-1 text-[11px] text-[#8A94A6]">{student.studentNo || '—'}</p></div>
                  <span className="text-[10px] text-[#8A94A6]">{student.status || '—'}</span>
                </Link>
              ))}
            </div>}
      </section>

      <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="border-b border-[#F0F2F5] px-5 py-4"><h2 className="text-sm font-bold text-[#14213D]">Teaching assignments</h2></div>
        {assignments.isLoading ? <p className="p-6 text-sm text-slate-500">Loading assignments…</p>
          : !assignments.data?.data.length ? <p className="p-6 text-sm text-slate-500">No teaching assignments for this class.</p>
            : <div className="divide-y divide-[#F0F2F5]">
              {assignments.data.data.map((assignment) => (
                <div key={assignment.id} className="p-4"><p className="text-xs font-semibold text-[#14213D]">{assignment.subjectName || 'Subject'}</p><p className="mt-1 text-[11px] text-[#8A94A6]">{assignment.teacherName || 'Teacher'}</p></div>
              ))}
            </div>}
      </section>
    </div>
  );
}
