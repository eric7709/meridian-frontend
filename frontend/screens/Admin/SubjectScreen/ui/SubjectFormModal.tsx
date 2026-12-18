'use client';

import { useState } from 'react';
import { X, Save, BookOpen, Hash, Layers, Building2, PlusCircle, Pencil, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useCreateSubject, useUpdateSubject } from '@/features/subject';
import { useSearchDepartments } from '@/features/department';
import type { SubjectResponse, SubjectLevel } from '../utils/types';
import { LEVELS } from '../utils/constants';

interface SubjectFormModalProps {
  subject?: SubjectResponse | null;
  onClose: () => void;
}

export default function SubjectFormModal({ subject, onClose }: SubjectFormModalProps) {
  const isEditMode = Boolean(subject);

  // Initialised from props; the parent mounts this modal fresh each time it opens.
  const [name, setName] = useState(subject?.name ?? '');
  const [code, setCode] = useState(subject?.code ?? '');
  const [level, setLevel] = useState<SubjectLevel>((subject?.level as SubjectLevel) ?? 'SS');
  const [departmentId, setDepartmentId] = useState(subject?.departmentId ? String(subject.departmentId) : '');
  const [error, setError] = useState('');

  const createSubject = useCreateSubject();
  const updateSubject = useUpdateSubject();
  const isSaving = createSubject.isPending || updateSubject.isPending;

  const departments = useSearchDepartments({ page: 1, limit: 100, sortBy: 'name', sortDirection: 'asc' });
  const departmentOptions = (departments.data?.data ?? [])
    .filter((d) => /^(sciences?|arts?|commercial|junior)$/i.test(d.name ?? '') || String(d.id) === departmentId)
    .map((d) => ({ value: String(d.id), label: d.name ?? `#${d.id}` }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    // Department is intentionally NOT required — JSS subjects don't have one
    if (!name.trim() || !code.trim() || !level) {
      setError('Subject name, code and level are required.');
      return;
    }
    setError('');

    const payload = {
      name: name.trim(),
      code: code.trim().toUpperCase(),
      level,
      departmentId: departmentId ? Number(departmentId) : undefined,
    };

    try {
      if (isEditMode && subject) {
        await updateSubject.mutateAsync({ id: subject.id, payload });
        toast.success('Subject updated');
      } else {
        await createSubject.mutateAsync(payload);
        toast.success('Subject created');
      }
      onClose();
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save this subject.'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm transition-opacity" onClick={() => !isSaving && onClose()} />

      <div className="relative w-full max-w-md overflow-visible rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div className="flex items-center gap-3">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${isEditMode ? 'bg-[#FFF8E1] text-[#F57F17]' : 'bg-[#F0F4FF] text-[#2F5BEA]'}`}>
              {isEditMode ? <Pencil size={16} /> : <PlusCircle size={16} />}
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-[#14213D]">{isEditMode ? 'Edit Subject' : 'Create Subject'}</h3>
              <p className="text-[12px] text-[#8A94A6]">{isEditMode ? 'Update the subject details.' : 'Add a new subject to the curriculum.'}</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]">
            <X size={18} />
          </button>
        </div>

        <form id="subject-form" onSubmit={handleSave} className="space-y-4 p-6">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
              <BookOpen size={12} className="text-[#2F5BEA]" />
              Subject Name
              <span className="text-[#C62828]">*</span>
            </label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mathematics" className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
              <Hash size={12} className="text-[#2F5BEA]" />
              Subject Code
              <span className="text-[#C62828]">*</span>
            </label>
            <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. MTH" className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] font-semibold uppercase tracking-wider text-[#14213D] outline-none transition placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
          </div>

          <SearchableSelect
            label="Level"
            icon={<Layers size={12} className="text-[#2F5BEA]" />}
            options={LEVELS}
            value={level}
            onChange={(v) => setLevel(v as SubjectLevel)}
            placeholder="Select level..."
            searchPlaceholder="Search levels..."
            required
          />

          <div>
            <SearchableSelect
              label="Department"
              icon={<Building2 size={12} className="text-[#2F5BEA]" />}
              options={[{ value: '', label: 'No department' }, ...departmentOptions]}
              value={departmentId}
              onChange={setDepartmentId}
              placeholder="No department (optional)"
              searchPlaceholder="Search departments..."
            />
            <p className="mt-1 text-[11px] text-[#8A94A6]">
              Leave empty for JSS subjects — departments apply to senior classes only.
            </p>
          </div>
          {error && <p className="text-[11px] font-medium text-[#C62828]">{error}</p>}
        </form>

        <div className="flex items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button onClick={onClose} disabled={isSaving} type="button" className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm transition hover:bg-slate-50">Cancel</button>
          <button type="submit" form="subject-form" disabled={isSaving} className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#2348c5] disabled:opacity-60">
            {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {isSaving ? 'Saving...' : isEditMode ? 'Save Changes' : 'Create Subject'}
          </button>
        </div>
      </div>
    </div>
  );
}