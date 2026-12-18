'use client';

import StudentSearchSelect from '@/shared/ui/StudentSearchSelect';
import { useState } from 'react';
import { Save, User, GraduationCap, Calendar, PlusCircle, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import Modal from '@/shared/ui/Modal';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { useGetStudent } from '@/features/student/hooks/useGetStudent';
import { useEnrollEnrollment } from '@/features/enrollment/hooks/useEnrollEnrollment';

interface StudentPlacementFormProps { onClose: () => void; }

export default function StudentPlacementForm({ onClose }: StudentPlacementFormProps) {
  const [studentId, setStudentId] = useState('');
  const [classId, setClassId] = useState('');
  const [enrolledOn, setEnrolledOn] = useState(new Date().toISOString().slice(0, 10));
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const classes = useSearchClassRooms({ page: 1, limit: 200 });
  // Ask the backend for the session explicitly marked as current.
  const sessions = useSearchAcademicSessions({ isCurrent: true, page: 1, limit: 5 });
  const currentSession = sessions.data?.data?.[0];

  const sessionId = currentSession?.id != null ? String(currentSession.id) : '';
  const createEnrollment = useEnrollEnrollment();

  const [studentName, setStudentName] = useState('');
  const pickedStudent = useGetStudent(studentId ? Number(studentId) : undefined);
  const currentClassName = pickedStudent.data?.currentClassName;
  const classOptions = (classes.data?.data ?? []).map((item) => ({ value: String(item.id), label: item.name ?? `Class ${item.id}` }));

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!studentId || !classId || !sessionId || !currentSession?.id) {
      toast.error(!currentSession?.id ? 'No current academic session is configured. Set a current session before enrolling students.' : 'Select a student and class.');
      return;
    }
    setIsConfirmOpen(true);
  };

  const confirmEnrollment = async () => {
    try {
      await createEnrollment.mutateAsync({
        studentId: Number(studentId),
        classId: Number(classId),
        sessionId: Number(sessionId),
        enrolledOn: enrolledOn || undefined,
      });
      toast.success('Student enrolled successfully.');
      setIsConfirmOpen(false);
      onClose();
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? 'Could not create this enrolment.');
    }
  };

  return (
    <section className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <div className="flex items-center justify-between border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]"><PlusCircle size={16} /></div>
          <div><h2 className="text-[16px] font-bold text-[#14213D]">New Student Enrolment</h2><p className="text-[12px] text-[#8A94A6]">Place an existing student in a class for an academic session.</p></div>
        </div>
        <button type="button" onClick={onClose} disabled={createEnrollment.isPending} aria-label="Close enrolment form" className="rounded-full p-2 text-[#8A94A6] hover:bg-[#E6E9F0] disabled:opacity-50"><X size={18} /></button>
      </div>
      <form onSubmit={handleSave} className="space-y-4 p-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <StudentSearchSelect label="Student" placeholder="Select student" required value={studentId} onChange={(v, name) => { setStudentId(v); setStudentName(name); }} />
            {studentId && (
              <div style={{ border: '1px solid #EDF0F5' }} className="mt-2 flex items-center gap-2 rounded-lg bg-[#F8F9FA] px-3 py-2 text-[12px]">
                <GraduationCap size={14} className="shrink-0 text-[#2F5BEA]" />
                <span className="text-[#8A94A6]">Current class:</span>
                {pickedStudent.isLoading
                  ? <span className="text-[#8A94A6]">Checking…</span>
                  : currentClassName
                    ? <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-bold text-[#2F5BEA]">{currentClassName}</span>
                    : <span className="font-semibold text-[#B26A00]">Not placed in any class yet</span>}
              </div>
            )}
          </div>
          <SearchableSelect label="Class" icon={<GraduationCap size={12} className="text-[#2F5BEA]" />} options={classOptions} value={classId} onChange={setClassId} placeholder={classes.isLoading ? 'Loading classes...' : 'Select class...'} searchPlaceholder="Search classes..." required />
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]"><Calendar size={12} className="text-[#2F5BEA]" /> Academic session</label>
            <div className="flex h-10 w-full items-center rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 text-[13px] font-semibold text-[#14213D]">
              {sessions.isLoading ? 'Loading current session...' : currentSession?.label ?? 'No current session configured'}
            </div>
            {!sessions.isLoading && !currentSession && <p className="mt-1 text-[11px] text-red-600">Set a current academic session before creating an enrolment.</p>}
          </div>
          <div><label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Enrolled On</label><input type="date" value={enrolledOn} onChange={(event) => setEnrolledOn(event.target.value)} className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" /></div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E9F0] pt-4">
          <p className="text-[11px] text-[#8A94A6]">A student can have only one enrolment per academic session. Use Promote for the next session.</p>
          <div className="flex items-center gap-2"><button onClick={onClose} type="button" disabled={createEnrollment.isPending} className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475]">Cancel</button><button type="submit" disabled={createEnrollment.isPending || classes.isLoading || sessions.isLoading || !currentSession?.id} className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white disabled:opacity-60">{createEnrollment.isPending ? <><Loader2 size={14} className="animate-spin" />Saving...</> : <><Save size={14} />Create Enrolment</>}</button></div>
        </div>
      </form>
      {isConfirmOpen && (
        <Modal
          title="Confirm student enrolment"
          description="Please review the details before creating this enrolment."
          onClose={() => !createEnrollment.isPending && setIsConfirmOpen(false)}
          footer={
            <>
              <button
                type="button"
                onClick={() => setIsConfirmOpen(false)}
                disabled={createEnrollment.isPending}
                className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] disabled:opacity-50"
              >
                Go back
              </button>
              <button
                type="button"
                onClick={confirmEnrollment}
                disabled={createEnrollment.isPending}
                className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white disabled:opacity-60"
              >
                {createEnrollment.isPending ? <><Loader2 size={14} className="animate-spin" />Enrolling...</> : <><Save size={14} />Confirm enrolment</>}
              </button>
            </>
          }
        >
          <div className="space-y-3">
            <div className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Student</p>
              <p className="mt-1 text-[13px] font-semibold text-[#14213D]">{studentName ?? '—'}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-[#E6E9F0] p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Class</p>
                <p className="mt-1 text-[13px] font-semibold text-[#14213D]">{classOptions.find((item) => item.value === classId)?.label ?? '—'}</p>
              </div>
              <div className="rounded-lg border border-[#E6E9F0] p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Academic session</p>
                <p className="mt-1 text-[13px] font-semibold text-[#14213D]">{currentSession?.label ?? 'No current session'}</p>
              </div>
            </div>
            <div className="rounded-lg border border-[#E6E9F0] p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Enrolled on</p>
              <p className="mt-1 text-[13px] font-semibold text-[#14213D]">{enrolledOn || 'Not specified'}</p>
            </div>
            <p className="text-[11px] leading-5 text-[#8A94A6]">Confirming will create this student's enrolment for the selected class and academic session.</p>
          </div>
        </Modal>
      )}
    </section>
  );
}
