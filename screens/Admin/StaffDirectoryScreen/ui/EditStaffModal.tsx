'use client';

import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { SelectField, TextField } from '@/shared/ui/FormFields';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useUpdateStaff } from '@/features/staff/hooks/useUpdateStaff';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';
import { EmploymentType_VALUES, type EmploymentType, type StaffResponse } from '@/features/staff/types';

const EMPLOYMENT_LABELS: Record<EmploymentType, string> = { FULL_TIME: 'Full-time', PART_TIME: 'Part-time', CONTRACT: 'Contract' };

/** Edits the staff record itself. Name, email and role belong to the login account and are not changed here. */
export default function EditStaffModal({ staff, onClose }: { staff: StaffResponse; onClose: () => void }) {
  const update = useUpdateStaff();
  const departments = useSearchDepartments({ page: 1, limit: 100, sortBy: 'name', sortDirection: 'asc' });
  const [form, setForm] = useState({
    employmentType: (staff.employmentType ?? 'FULL_TIME') as EmploymentType,
    departmentId: staff.departmentId != null ? String(staff.departmentId) : '',
    phone: staff.phone ?? '',
    nationality: staff.nationality ?? '',
    stateOfOrigin: staff.stateOfOrigin ?? '',
    lgaOfOrigin: staff.lgaOfOrigin ?? '',
    religion: staff.religion ?? '',
    homeAddress: staff.homeAddress ?? '',
  });
  const set = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const departmentOptions = (departments.data?.data ?? [])
    .filter((item) => item.id != null)
    .map((item) => ({ value: String(item.id), label: item.name ?? 'Department' }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (staff.id == null || update.isPending) return;
    try {
      await update.mutateAsync({
        id: staff.id,
        payload: {
          employmentType: form.employmentType,
          departmentId: form.departmentId ? Number(form.departmentId) : undefined,
          phone: form.phone.trim() || undefined,
          nationality: form.nationality.trim(),
          stateOfOrigin: form.stateOfOrigin.trim(),
          lgaOfOrigin: form.lgaOfOrigin.trim(),
          religion: form.religion.trim(),
          homeAddress: form.homeAddress.trim(),
        },
      });
      toast.success('Staff details updated.');
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not update this staff member.'));
    }
  };

  return (
    <Modal
      title="Edit staff"
      description={staff.userFullName ?? 'Staff member'}
      size="lg"
      onClose={() => !update.isPending && onClose()}
      footer={
        <>
          <button type="button" onClick={onClose} disabled={update.isPending} className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50">Cancel</button>
          <button type="submit" form="edit-staff-form" disabled={update.isPending} className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-[#2549C4] disabled:opacity-60">
            {update.isPending && <Loader2 size={13} className="animate-spin" />}
            {update.isPending ? 'Saving…' : 'Save changes'}
          </button>
        </>
      }
    >
      <form id="edit-staff-form" onSubmit={submit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField label="Employment type" value={form.employmentType} onChange={(value) => set('employmentType', value)} options={EmploymentType_VALUES.map((value) => ({ value, label: EMPLOYMENT_LABELS[value] }))} />
        <SelectField label="Department" value={form.departmentId} onChange={(value) => set('departmentId', value)} placeholder={departments.isPending ? 'Loading departments…' : 'No department'} options={departmentOptions} />
        <TextField label="Phone number" value={form.phone} onChange={(value) => set('phone', value)} />
        <TextField label="Nationality" value={form.nationality} onChange={(value) => set('nationality', value)} />
        <TextField label="State of origin" value={form.stateOfOrigin} onChange={(value) => set('stateOfOrigin', value)} />
        <TextField label="Local government area" value={form.lgaOfOrigin} onChange={(value) => set('lgaOfOrigin', value)} />
        <TextField label="Religion" value={form.religion} onChange={(value) => set('religion', value)} />
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[12px] font-medium text-[#5B6475]">Residential address</label>
          <textarea value={form.homeAddress} onChange={(event) => set('homeAddress', event.target.value)} rows={3} className="w-full rounded-lg border border-[#DDE2EC] bg-white px-3 py-2.5 text-[13px] text-[#14213D] outline-none transition hover:border-[#B9C2D6] focus-visible:border-[#2F5BEA] focus-visible:ring-2 focus-visible:ring-[#2F5BEA]/25" />
        </div>
      </form>
    </Modal>
  );
}
