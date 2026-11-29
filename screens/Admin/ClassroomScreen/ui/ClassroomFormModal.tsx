// screens/Admin/ClassroomScreen/ui/ClassroomFormModal.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  X,
  Save,
  GraduationCap,
  Users,
  Hash,
  PlusCircle,
  Pencil,
  Building2, // ✅ New icon for department
} from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import type { ClassRoom, Level } from '../utils/types';
import { LEVELS, TEACHERS } from '../utils/constants';

// ───────────────────────────────────────────────────────────
// Departments (add to your constants file later)
// ───────────────────────────────────────────────────────────
const DEPARTMENTS = [
  { value: 'SCIENCES', label: 'Sciences' },
  { value: 'ARTS', label: 'Arts' },
  { value: 'COMMERCIAL', label: 'Commercial' },
  { value: 'TECHNICAL', label: 'Technical' },
];

export interface AdminClassroomFormData {
  id: number;
  name: string;
  level: Level;
  arm: string;
  department: string | null; // ✅ New optional field
  formTeacherName: string | null;
}

interface ClassroomFormModalProps {
  classroom?: AdminClassroomFormData | null;
  onClose: () => void;
}

export default function ClassroomFormModal({
  classroom,
  onClose,
}: ClassroomFormModalProps) {
  const isEditMode = Boolean(classroom);

  const [name, setName] = useState('');
  const [level, setLevel] = useState<Level>('SS1');
  const [arm, setArm] = useState('');
  const [department, setDepartment] = useState('');
  const [formTeacherId, setFormTeacherId] = useState('');

  useEffect(() => {
    if (classroom) {
      setName(classroom.name);
      setLevel(classroom.level);
      setArm(classroom.arm);
      setDepartment(classroom.department ?? '');
      setFormTeacherId(
        TEACHERS.find((t) => t.label === classroom.formTeacherName)?.value || '',
      );
    } else {
      setName('');
      setLevel('SS1');
      setArm('');
      setDepartment('');
      setFormTeacherId('');
    }
  }, [classroom]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !level || !arm.trim()) {
      alert('Please fill in all required fields.');
      return;
    }

    const payload = {
      name: name.trim(),
      level,
      arm: arm.trim().toUpperCase(),
      department: department || null, // ✅ Optional
      formTeacherId: formTeacherId || null,
    };

    if (isEditMode && classroom) {
      console.log('Updating classroom:', { id: classroom.id, ...payload });
      alert('Classroom updated! (backend integration pending)');
    } else {
      console.log('Creating classroom:', payload);
      alert('Classroom created! (backend integration pending)');
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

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
                {isEditMode ? 'Edit Classroom' : 'Create Classroom'}
              </h3>
              <p className="text-[12px] text-[#8A94A6]">
                {isEditMode
                  ? 'Update the class details.'
                  : 'Set up a new class section.'}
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
          {/* Class name */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
              <GraduationCap size={12} className="text-[#2F5BEA]" />
              Class Name
              <span className="text-[#C62828]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. SS1 A"
              className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>

          {/* Level */}
          <SearchableSelect
            label="Level"
            icon={<Hash size={12} className="text-[#2F5BEA]" />}
            options={LEVELS}
            value={level}
            onChange={(v) => setLevel(v as Level)}
            placeholder="Select level..."
            searchPlaceholder="Search levels..."
            required
          />

          {/* Arm — text input */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
              <Hash size={12} className="text-[#2F5BEA]" />
              Arm
              <span className="text-[#C62828]">*</span>
            </label>
            <input
              type="text"
              value={arm}
              onChange={(e) => setArm(e.target.value)}
              placeholder="e.g. A"
              className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] font-semibold uppercase tracking-wider text-[#14213D] outline-none transition placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>

          {/* Department — optional */}
          <SearchableSelect
            label="Department"
            icon={<Building2 size={12} className="text-[#2F5BEA]" />}
            options={[
              { value: '', label: 'No department' },
              ...DEPARTMENTS,
            ]}
            value={department}
            onChange={setDepartment}
            placeholder="Select department (optional)..."
            searchPlaceholder="Search departments..."
          />

          {/* Form Teacher */}
          <SearchableSelect
            label="Form Teacher"
            icon={<Users size={12} className="text-[#2F5BEA]" />}
            options={[{ value: '', label: 'No form teacher' }, ...TEACHERS]}
            value={formTeacherId}
            onChange={setFormTeacherId}
            placeholder="Select a teacher..."
            searchPlaceholder="Search by teacher name..."
          />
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
            {isEditMode ? 'Save Changes' : 'Create Classroom'}
          </button>
        </div>
      </div>
    </div>
  );
}