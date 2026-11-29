// screens/Admin/AssignmentScreen/ui/AssignmentFormModal.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  X,
  Save,
  User,
  BookOpen,
  GraduationCap,
  PlusCircle,
  Pencil,
} from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';

// ───────────────────────────────────────────────────────────
// Dummy Data (replace with API later)
// ───────────────────────────────────────────────────────────
const TEACHERS = [
  { value: 't1', label: 'Mr. O. Adeyemi' },
  { value: 't2', label: 'Mrs. C. Belo' },
  { value: 't3', label: 'Mr. Eze' },
  { value: 't4', label: 'Ms. Nwosu' },
  { value: 't5', label: 'Mrs. Okoro' },
  { value: 't6', label: 'Mr. Ibrahim' },
];

const SUBJECTS = [
  { value: 's1', label: 'Mathematics' },
  { value: 's2', label: 'Further Mathematics' },
  { value: 's3', label: 'English Language' },
  { value: 's4', label: 'Physics' },
  { value: 's5', label: 'Chemistry' },
  { value: 's6', label: 'Biology' },
  { value: 's7', label: 'Economics' },
];

const CLASSES = [
  { value: 'c1', label: 'SS1 A' },
  { value: 'c2', label: 'SS1 B' },
  { value: 'c3', label: 'SS2 A' },
  { value: 'c4', label: 'SS2 B' },
  { value: 'c5', label: 'SS3 A' },
  { value: 'c6', label: 'SS3 B' },
];

// ───────────────────────────────────────────────────────────
// Types
// ───────────────────────────────────────────────────────────
export interface Assignment {
  id: number;
  teacher: string;
  subject: string;
  class: string;
  session: string;
  students: number;
}

interface AssignmentFormModalProps {
  /** If provided, the modal is in EDIT mode. If null/undefined, it's in CREATE mode. */
  assignment?: Assignment | null;
  onClose: () => void;
}

// ───────────────────────────────────────────────────────────
// Main Modal
// ───────────────────────────────────────────────────────────
export default function AssignmentFormModal({
  assignment,
  onClose,
}: AssignmentFormModalProps) {
  const isEditMode = Boolean(assignment);

  // ✅ State is shared — no duplication between create vs edit
  const [teacherId, setTeacherId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [classId, setClassId] = useState('');

  // Pre-fill in edit mode
  useEffect(() => {
    if (assignment) {
      setTeacherId(
        TEACHERS.find((t) => t.label === assignment.teacher)?.value || '',
      );
      setSubjectId(
        SUBJECTS.find((s) => s.label === assignment.subject)?.value || '',
      );
      setClassId(
        CLASSES.find((c) => c.label === assignment.class)?.value || '',
      );
    } else {
      setTeacherId('');
      setSubjectId('');
      setClassId('');
    }
  }, [assignment]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!teacherId || !subjectId || !classId) {
      alert('Please fill in all required fields.');
      return;
    }

    if (isEditMode && assignment) {
      // Future: PUT /api/meridian/assignments/{id}
      console.log('Updating assignment:', {
        id: assignment.id,
        teacherId,
        subjectId,
        classId,
      });
      alert('Assignment updated! (backend integration pending)');
    } else {
      // Future: POST /api/meridian/assignments
      console.log('Creating assignment:', { teacherId, subjectId, classId });
      alert('Assignment created! (backend integration pending)');
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md overflow-visible rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                isEditMode
                  ? 'bg-[#FFF8E1] text-[#F57F17]'
                  : 'bg-[#F0F4FF] text-[#2F5BEA]'
              }`}
            >
              {isEditMode ? <Pencil size={16} /> : <PlusCircle size={16} />}
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-[#14213D]">
                {isEditMode ? 'Edit Assignment' : 'Assign Teacher'}
              </h3>
              <p className="text-[12px] text-[#8A94A6]">
                {isEditMode
                  ? 'Update the teacher, subject, or class.'
                  : 'Create a new teaching assignment.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="space-y-4 p-6">
          <SearchableSelect
            label="Teacher"
            icon={<User size={12} className="text-[#2F5BEA]" />}
            options={TEACHERS}
            value={teacherId}
            onChange={setTeacherId}
            placeholder="Select a teacher..."
            searchPlaceholder="Search by teacher name..."
            required
          />

          <SearchableSelect
            label="Subject"
            icon={<BookOpen size={12} className="text-[#2F5BEA]" />}
            options={SUBJECTS}
            value={subjectId}
            onChange={setSubjectId}
            placeholder="Select a subject..."
            searchPlaceholder="Search by subject..."
            required
          />

          <SearchableSelect
            label="Class"
            icon={<GraduationCap size={12} className="text-[#2F5BEA]" />}
            options={CLASSES}
            value={classId}
            onChange={setClassId}
            placeholder="Select a class..."
            searchPlaceholder="Search class..."
            required
          />

          {/* Read-only session (edit mode only) */}
          {isEditMode && assignment && (
            <div className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FA] px-3 py-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
                Active Session
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-[#14213D]">
                {assignment.session}
              </p>
            </div>
          )}
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button
            onClick={onClose}
            type="button"
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5]"
          >
            <Save size={14} />
            {isEditMode ? 'Save Changes' : 'Create Assignment'}
          </button>
        </div>
      </div>
    </div>
  );
}