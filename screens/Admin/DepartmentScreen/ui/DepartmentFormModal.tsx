// screens/Admin/DepartmentScreen/ui/DepartmentFormModal.tsx
'use client';

import { useState, useEffect } from 'react';
import {
  X,
  Save,
  Building2,
  Users,
  Hash,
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

// ───────────────────────────────────────────────────────────
// Types
// ───────────────────────────────────────────────────────────
export interface DepartmentFormData {
  id: number;
  name: string;
  code: string;
  headTeacher: string;
}

interface DepartmentFormModalProps {
  /** If provided, the modal is in EDIT mode. If null/undefined, it's in CREATE mode. */
  department?: DepartmentFormData | null;
  onClose: () => void;
}

// ───────────────────────────────────────────────────────────
// Main Modal
// ───────────────────────────────────────────────────────────
export default function DepartmentFormModal({
  department,
  onClose,
}: DepartmentFormModalProps) {
  const isEditMode = Boolean(department);

  // ✅ State is shared — no duplication between create vs edit
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [headTeacherId, setHeadTeacherId] = useState('');

  // Pre-fill in edit mode
  useEffect(() => {
    if (department) {
      setName(department.name);
      setCode(department.code);
      setHeadTeacherId(
        TEACHERS.find((t) => t.label === department.headTeacher)?.value || '',
      );
    } else {
      setName('');
      setCode('');
      setHeadTeacherId('');
    }
  }, [department]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !code.trim() || !headTeacherId) {
      alert('Please fill in all required fields.');
      return;
    }

    const payload = {
      name: name.trim(),
      code: code.trim().toUpperCase(),
      headTeacherId,
    };

    if (isEditMode && department) {
      // Future: PUT /api/meridian/departments/{id}
      console.log('Updating department:', { id: department.id, ...payload });
      alert('Department updated! (backend integration pending)');
    } else {
      // Future: POST /api/meridian/departments
      console.log('Creating department:', payload);
      alert('Department created! (backend integration pending)');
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
                {isEditMode ? 'Edit Department' : 'Create Department'}
              </h3>
              <p className="text-[12px] text-[#8A94A6]">
                {isEditMode
                  ? 'Update the name, code, or head teacher.'
                  : 'Set up a new academic department.'}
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
          {/* Name */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
              <Building2 size={12} className="text-[#2F5BEA]" />
              Department Name
              <span className="text-[#C62828]">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Science Department"
              className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>

          {/* Code */}
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
              <Hash size={12} className="text-[#2F5BEA]" />
              Department Code
              <span className="text-[#C62828]">*</span>
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. SCI"
              className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] font-semibold uppercase tracking-wider text-[#14213D] outline-none transition placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
          </div>

          {/* Head Teacher */}
          <SearchableSelect
            label="Head of Department"
            icon={<Users size={12} className="text-[#2F5BEA]" />}
            options={TEACHERS}
            value={headTeacherId}
            onChange={setHeadTeacherId}
            placeholder="Select a teacher..."
            searchPlaceholder="Search by teacher name..."
            required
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
            {isEditMode ? 'Save Changes' : 'Create Department'}
          </button>
        </div>
      </div>
    </div>
  );
}