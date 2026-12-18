'use client';

import StudentSearchSelect from '@/shared/ui/StudentSearchSelect';
import { useState } from 'react';
import { X, Save, User, GraduationCap, Calendar, PlusCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks/useSearchAcademicSessions';
import { useEnrollEnrollment } from '@/features/enrollment/hooks/useEnrollEnrollment';

interface StudentPlacementFormModalProps { onClose: () => void; }

export default function StudentPlacementFormModal({ onClose }: StudentPlacementFormModalProps) {
  const [studentId, setStudentId] = useState('');
  const [classId, setClassId] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [enrolledOn, setEnrolledOn] = useState(new Date().toISOString().slice(0, 10));
  const classes = useSearchClassRooms({ page: 1, limit: 200 });
  const sessions = useSearchAcademicSessions({ page: 1, limit: 100 });
  const createEnrollment = useEnrollEnrollment();

  const [studentName, setStudentName] = useState('');
  const classOptions = (classes.data?.data ?? []).map((item) => ({ value: String(item.id), label: item.name ?? `Class ${item.id}` }));
  const sessionOptions = (sessions.data?.data ?? []).map((item) => ({ value: String(item.id), label: item.label ?? `Session ${item.id}` }));

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!studentId || !classId || !sessionId) {
      toast.error('Select a student, class and academic session.');
      return;
    }
    try {
      await createEnrollment.mutateAsync({
        studentId: Number(studentId), classId: Number(classId), sessionId: Number(sessionId), enrolledOn,
      });
      toast.success('Student placement created. Compulsory subjects were assigned automatically.');
      onClose();
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? 'Could not create this placement.');
    }
  };

  return <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
    <div className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm" onClick={() => !createEnrollment.isPending && onClose()} />
    <div className="relative w-full max-w-md overflow-visible rounded-2xl bg-white shadow-2xl">
      <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
        <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]"><PlusCircle size={16} /></div><div><h3 className="text-[16px] font-bold text-[#14213D]">New Placement</h3><p className="text-[12px] text-[#8A94A6]">Assign a student to a class for an academic session.</p></div></div>
        <button onClick={onClose} disabled={createEnrollment.isPending} className="rounded-full p-2 text-[#8A94A6] hover:bg-[#E6E9F0] disabled:opacity-50"><X size={18} /></button>
      </div>
      <form id="placement-form" onSubmit={handleSave} className="space-y-4 p-6">
        <StudentSearchSelect label="Student" placeholder="Select student" required value={studentId} onChange={(v, name) => { setStudentId(v); setStudentName(name); }} />
        <SearchableSelect label="Class" icon={<GraduationCap size={12} className="text-[#2F5BEA]" />} options={classOptions} value={classId} onChange={setClassId} placeholder={classes.isLoading ? 'Loading classes...' : 'Select class...'} searchPlaceholder="Search classes..." required />
        <SearchableSelect label="Session" icon={<Calendar size={12} className="text-[#2F5BEA]" />} options={sessionOptions} value={sessionId} onChange={setSessionId} placeholder={sessions.isLoading ? 'Loading sessions...' : 'Select session...'} searchPlaceholder="Search sessions..." required />
        <div><label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Placed On</label><input type="date" value={enrolledOn} onChange={(event) => setEnrolledOn(event.target.value)} className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" /></div>
        <p className="text-[11px] text-[#8A94A6]">A student can have only one enrollment per academic session. For end-of-year movement, use Promote instead.</p>
      </form>
      <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
        <button onClick={onClose} type="button" disabled={createEnrollment.isPending} className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475]">Cancel</button>
        <button type="submit" form="placement-form" disabled={createEnrollment.isPending || classes.isLoading || sessions.isLoading} className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white disabled:opacity-60">{createEnrollment.isPending ? <><Loader2 size={14} className="animate-spin" />Creating...</> : <><Save size={14} />Create Placement</>}</button>
      </div>
    </div>
  </div>;
}
