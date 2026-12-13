'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Save, GraduationCap, Users, Hash, PlusCircle, Pencil, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import BranchSelect from '@/shared/ui/BranchSelect';
import { useBranchChoice } from '@/features/branch';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useCreateClassRoom, useUpdateClassRoom } from '@/features/classroom';
import { useSearchStaff } from '@/features/staff';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';
import { useSearchClassRooms } from '@/features/classroom';
import type { ClassRoom, Level } from '../utils/types';
import { LEVELS } from '../utils/constants';

interface ClassroomFormModalProps {
  /** Provided → EDIT mode. Null/undefined → CREATE mode. */
  classroom?: ClassRoom | null;
  onClose: () => void;
}

export default function ClassroomFormModal({ classroom, onClose }: ClassroomFormModalProps) {
  const isEditMode = Boolean(classroom);

  // Initialised from props; the parent mounts this modal fresh each time it opens.
  const [name, setName] = useState(classroom?.name ?? '');
  const [level, setLevel] = useState<Level>(classroom?.level ?? 'SS1');
  const [arm, setArm] = useState(classroom?.arm ?? '');
  const [departmentId, setDepartmentId] = useState(classroom?.departmentId ? String(classroom.departmentId) : '');
  const departments = useSearchDepartments({ page: 1, limit: 100 });
  const departmentOptions = (departments.data?.data ?? []).filter((d) => d.id != null && (d.type ?? 'ACADEMIC') === 'ACADEMIC').map((d) => ({ value: String(d.id), label: d.name ?? 'Department' }));
  const juniorDepartment = departmentOptions.find((option) => option.label.trim().toLowerCase() === 'junior');
  useEffect(() => {
    if (isEditMode) return;
    const isJuniorClass = level.startsWith('JSS');
    setDepartmentId(isJuniorClass && juniorDepartment ? juniorDepartment.value : '');
  }, [level, juniorDepartment?.value, isEditMode]);
  const [formTeacherId, setFormTeacherId] = useState(classroom?.formTeacherId ? String(classroom.formTeacherId) : '');
  const [copyFromId, setCopyFromId] = useState('');
  const [copyTouched, setCopyTouched] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  // A superadmin picks the branch the new class belongs to; teachers and classes to copy then come from that branch.
  const branch = useBranchChoice();
  const scope = isEditMode ? undefined : branch.scope;
  const needsBranch = !isEditMode && branch.missing;
  const changeBranch = (id: string) => {
    branch.setBranchId(id);
    setFormTeacherId('');
    setCopyFromId('');
    setCopyTouched(false);
  };

  const createClassRoom = useCreateClassRoom();
  const updateClassRoom = useUpdateClassRoom();
  const isSaving = createClassRoom.isPending || updateClassRoom.isPending;

  const staff = useSearchStaff({ staffRole: 'TEACHER', page: 1, limit: 100, sortBy: 'staffNo', sortDirection: 'asc' }, { branchId: scope, enabled: !needsBranch });
  const teacherOptions = (staff.data?.data ?? []).map((s) => ({
    value: String(s.id),
    label: `${s.userFullName ?? s.staffNo ?? 'Teacher'}${s.staffNo ? ` (${s.staffNo})` : ''}`,
  }));

  // a new class usually offers what the other classes of its level offer, so suggest one to copy from
  const existingClasses = useSearchClassRooms({ page: 1, limit: 100 }, { branchId: scope, enabled: !needsBranch });
  const classList = existingClasses.data?.data ?? [];
  const copyOptions = [...classList]
    .filter((c) => c.id != null)
    .sort((a, b) => Number(b.level === level) - Number(a.level === level) || (a.name ?? '').localeCompare(b.name ?? ''))
    .map((c) => ({ value: String(c.id), label: `${c.name}${c.level === level ? ' · same level' : ''}` }));
  useEffect(() => {
    if (isEditMode || copyTouched) return;
    const sameLevel = classList.find((c) => c.level === level && c.id != null);
    setCopyFromId(sameLevel ? String(sameLevel.id) : '');
  }, [level, classList.length, isEditMode, copyTouched]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    if (needsBranch) {
      setError('Choose the branch this class belongs to.');
      return;
    }
    if (!name.trim() || !level || !arm.trim()) {
      setError('Class name, level and arm are required.');
      return;
    }
    setError('');

    const payload = {
      name: name.trim(),
      level,
      arm: arm.trim().toUpperCase(),
      departmentId: departmentId ? Number(departmentId) : undefined,
      formTeacherId: formTeacherId ? Number(formTeacherId) : undefined,
    };

    try {
      if (isEditMode && classroom) {
        await updateClassRoom.mutateAsync({ id: classroom.id, payload });
        toast.success('Classroom updated');
      } else {
        const created = await createClassRoom.mutateAsync({
          payload: { ...payload, copySubjectsFromClassId: copyFromId ? Number(copyFromId) : undefined },
          branchId: branch.scope,
        });
        toast.success('Classroom created', {
          description: copyFromId ? 'Its subject list was copied. Check it before students choose subjects.' : 'It has no subjects yet.',
          action: { label: 'Set subjects', onClick: () => router.push(`/admin/class-subjects?classId=${created.id}`) },
        });
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save this classroom.'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm transition-opacity"
        onClick={() => !isSaving && onClose()}
      />

      <div className="relative flex h-[70vh] max-h-[70vh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200" style={{ display: 'flex', flexDirection: 'column', height: '70vh', maxHeight: '70vh', overflow: 'hidden' }}>
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5" style={{ flexShrink: 0 }}>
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
        <form id="classroom-form" onSubmit={handleSave} className="min-h-0 flex-1 space-y-4 overflow-y-auto overflow-x-hidden overscroll-contain p-6" style={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }}>
          {!isEditMode && (
            <BranchSelect value={branch.branchId} onChange={changeBranch} hint="The class, its teachers and subjects belong to this branch." />
          )}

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

          <SearchableSelect
            label="Department"
            icon={<Users size={12} className="text-[#2F5BEA]" />}
            options={departmentOptions}
            value={departmentId}
            onChange={setDepartmentId}
            placeholder={departments.isPending ? 'Loading departments...' : departmentId ? 'Select a department...' : level.startsWith('JSS') ? 'Junior department not found' : 'No department'}
            searchPlaceholder="Search departments..."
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


          {error && <p className="text-[11px] font-medium text-[#C62828]">{error}</p>}

          {/* Form Teacher */}
          <SearchableSelect
            label="Form Teacher"
            icon={<Users size={12} className="text-[#2F5BEA]" />}
            options={[{ value: '', label: 'No form teacher' }, ...teacherOptions]}
            value={formTeacherId}
            onChange={setFormTeacherId}
            placeholder={needsBranch ? 'Choose a branch first' : staff.isPending ? 'Loading teachers...' : 'Select a teacher...'}
            searchPlaceholder="Search by teacher name..."
          />

          {!isEditMode && (
            <SearchableSelect
              label="Copy subjects from"
              icon={<GraduationCap size={12} className="text-[#2F5BEA]" />}
              options={[{ value: '', label: 'Do not copy (set subjects later)' }, ...copyOptions]}
              value={copyFromId}
              onChange={(v) => { setCopyFromId(v); setCopyTouched(true); }}
              placeholder={needsBranch ? 'Choose a branch first' : 'Choose a class...'}
              searchPlaceholder="Search classes..."
            />
          )}
        </form>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4" style={{ flexShrink: 0 }}>
          <button
            onClick={onClose}
            type="button"
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="classroom-form"
            disabled={isSaving}
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:opacity-60"
          >
            {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {isSaving ? 'Saving...' : isEditMode ? 'Save Changes' : 'Create Classroom'}
          </button>
        </div>
      </div>
    </div>
  );
}
