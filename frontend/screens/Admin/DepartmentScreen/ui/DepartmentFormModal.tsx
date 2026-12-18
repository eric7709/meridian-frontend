'use client';

import { useState } from 'react';
import { X, Save, Building2, Users, PlusCircle, Pencil, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useCreateDepartment, useUpdateDepartment } from '@/features/department';
import type { DepartmentResponse } from '@/features/department';
import { useSearchStaff } from '@/features/staff';

interface DepartmentFormModalProps {
  /** Provided → EDIT mode. Null/undefined → CREATE mode. */
  department?: DepartmentResponse | null;
  onClose: () => void;
}

export default function DepartmentFormModal({ department, onClose }: DepartmentFormModalProps) {
  const isEditMode = Boolean(department);

  // Initialised from props; the parent mounts this modal fresh each time it opens.
  const [name, setName] = useState(department?.name ?? '');
  const [headStaffId, setHeadStaffId] = useState(department?.headStaffId ? String(department.headStaffId) : '');
  const [code, setCode] = useState(department?.code ?? '');
  const [type, setType] = useState<'ACADEMIC' | 'STAFF_ONLY'>(department?.type ?? 'ACADEMIC');
  const [error, setError] = useState('');

  const createDepartment = useCreateDepartment();
  const updateDepartment = useUpdateDepartment();
  const isSaving = createDepartment.isPending || updateDepartment.isPending;

  const staff = useSearchStaff({ page: 1, limit: 100, sortBy: 'staffNo', sortDirection: 'asc' });
  const staffOptions = (staff.data?.data ?? []).map((s) => ({
    value: String(s.id),
    label: `${s.userFullName ?? s.staffNo ?? 'Staff'}${s.staffNo ? ` (${s.staffNo})` : ''}`,
  }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    if (!name.trim()) {
      setError('Department name is required.');
      return;
    }
    if (type === 'ACADEMIC' && code.trim() && !/^\d{3}$/.test(code.trim())) {
      setError('Department code must be exactly 3 digits, e.g. 514.');
      return;
    }
    setError('');

    const payload = {
      name: name.trim(),
      code: type === 'ACADEMIC' ? code.trim() : '',
      type,
      headStaffId: headStaffId ? Number(headStaffId) : undefined,
    };

    try {
      if (isEditMode && department?.id) {
        await updateDepartment.mutateAsync({ id: department.id, payload });
        toast.success('Department updated');
      } else {
        await createDepartment.mutateAsync(payload);
        toast.success('Department created');
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save this department.'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm" onClick={() => !isSaving && onClose()} />

      <div className="relative flex h-[70vh] max-h-[70vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200" style={{ display: 'flex', flexDirection: 'column', height: '70vh', maxHeight: '70vh', overflow: 'hidden' }}>
        <div className="flex shrink-0 items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5" style={{ flexShrink: 0 }}>
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                isEditMode ? 'bg-[#FFF8E1] text-[#F57F17]' : 'bg-[#F0F4FF] text-[#2F5BEA]'
              }`}
            >
              {isEditMode ? <Pencil size={16} /> : <PlusCircle size={16} />}
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-[#14213D]">
                {isEditMode ? 'Edit Department' : 'Create Department'}
              </h3>
              <p className="text-[12px] text-[#8A94A6]">
                {isEditMode ? 'Update the name or head of department.' : 'Set up a new academic department.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close"
            className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]"
          >
            <X size={18} />
          </button>
        </div>

        <form id="department-form" onSubmit={handleSave} className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden overscroll-contain p-6" style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }}>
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
              placeholder="e.g. Sciences"
              className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
            {error && <p className="mt-1 text-[11px] font-medium text-[#C62828]">{error}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">Who belongs to it</label>
            <div className="grid grid-cols-2 gap-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {([['ACADEMIC', 'Students and staff', 'A senior-school department such as Sciences'], ['STAFF_ONLY', 'Staff only', 'Junior Secondary, IT, Senate, School Owner']] as const).map(([value, title, hint]) => (
                <button key={value} type="button" onClick={() => setType(value)} className={`rounded-lg border p-3 text-left transition ${type === value ? 'border-[#2F5BEA] bg-[#EEF2FF]' : 'border-[#E6E9F0] bg-white hover:border-[#C9D1E3]'}`}>
                  <span className={`block text-[12px] font-bold ${type === value ? 'text-[#2F5BEA]' : 'text-[#14213D]'}`}>{title}</span>
                  <span className="mt-0.5 block text-[11px] text-[#8A94A6]">{hint}</span>
                </button>
              ))}
            </div>
          </div>

          {type === 'ACADEMIC' && (
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">Department code</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={3}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g. 514"
              className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 font-mono text-[13px] text-[#14213D] outline-none transition placeholder:font-sans placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
            />
            <p className="mt-1 text-[11px] text-[#8A94A6]">Three digits. It is the middle part of every admission number in this department.</p>
          </div>
          )}

          <SearchableSelect
            label="Head of Department"
            icon={<Users size={12} className="text-[#2F5BEA]" />}
            options={staffOptions}
            value={headStaffId}
            onChange={setHeadStaffId}
            placeholder={staff.isPending ? 'Loading staff...' : 'Select a staff member...'}
            searchPlaceholder="Search by staff name..."
          />
        </form>

        <div className="flex shrink-0 items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4" style={{ flexShrink: 0 }}>
          <button
            onClick={onClose}
            type="button"
            disabled={isSaving}
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="department-form"
            disabled={isSaving}
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:opacity-60"
          >
            {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {isSaving ? 'Saving...' : isEditMode ? 'Save Changes' : 'Create Department'}
          </button>
        </div>
      </div>
    </div>
  );
}
