'use client';

import { useState } from 'react';
import { X, Save, User, GraduationCap, Calendar, PlusCircle } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { CLASSES, SESSIONS, STUDENTS } from '../utils/constants';

interface StudentPlacementFormModalProps { onClose: () => void; }

export default function StudentPlacementFormModal({ onClose }: StudentPlacementFormModalProps) {
  const [studentId, setStudentId] = useState('');
  const [classId, setClassId] = useState('');
  const [sessionId, setSessionId] = useState('1');
  const [enrolledOn, setEnrolledOn] = useState(new Date().toISOString().split('T')[0]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId || !classId || !sessionId) { alert('Please fill in all required fields.'); return; }
    console.log('Creating placement:', { studentId: Number(studentId), classId: Number(classId), sessionId: Number(sessionId), enrolledOn });
    alert('Placement created! (backend integration pending)');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative w-full max-w-md overflow-visible rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4FF] text-[#2F5BEA]"><PlusCircle size={16} /></div>
            <div>
              <h3 className="text-[16px] font-bold text-[#14213D]">New Placement</h3>
              <p className="text-[12px] text-[#8A94A6]">Assign a student to a class for this session.</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]"><X size={18} /></button>
        </div>

        <form onSubmit={handleSave} className="space-y-4 p-6">
          <SearchableSelect label="Student" icon={<User size={12} className="text-[#2F5BEA]" />} options={STUDENTS} value={studentId} onChange={setStudentId} placeholder="Select student..." searchPlaceholder="Search by name or admission no..." required />
          <SearchableSelect label="Class" icon={<GraduationCap size={12} className="text-[#2F5BEA]" />} options={CLASSES} value={classId} onChange={setClassId} placeholder="Select class..." searchPlaceholder="Search classes..." required />
          <SearchableSelect label="Session" icon={<Calendar size={12} className="text-[#2F5BEA]" />} options={SESSIONS} value={sessionId} onChange={setSessionId} placeholder="Select session..." searchPlaceholder="Search sessions..." required />
          <div>
            <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Placed On</label>
            <input type="date" value={enrolledOn} onChange={(e) => setEnrolledOn(e.target.value)} className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
          </div>
        </form>

        <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button onClick={onClose} type="button" className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50">Cancel</button>
          <button onClick={handleSave} type="button" className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5]"><Save size={14} />Create Placement</button>
        </div>
      </div>
    </div>
  );
}
