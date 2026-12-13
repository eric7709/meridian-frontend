'use client';

import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { SelectField, TextField } from '@/shared/ui/FormFields';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useRegisterStaff } from '@/features/staff/hooks/useRegisterStaff';
import BranchSelect from '@/shared/ui/BranchSelect';
import { useBranchChoice } from '@/features/branch';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';
import { EmploymentType_VALUES, StaffRole_VALUES, type EmploymentType, type StaffRole } from '@/features/staff/types';

const ROLE_LABELS: Record<StaffRole, string> = { TEACHER: 'Teacher', ADMIN: 'Admin', IT_SUPPORT: 'IT Support', PRINCIPAL: 'Principal' };
const EMPLOYMENT_LABELS: Record<EmploymentType, string> = { FULL_TIME: 'Full-time', PART_TIME: 'Part-time', CONTRACT: 'Contract' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<'firstName' | 'lastName' | 'email' | 'branch', string>>;

/** Registers a staff member: the server creates the login, generates the staff number and emails the password. */
export default function AddStaffModal({ onClose }: { onClose: () => void }) {
  const [firstName, setFirstName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [staffRole, setStaffRole] = useState<StaffRole>('TEACHER');
  const [employmentType, setEmploymentType] = useState<EmploymentType>('FULL_TIME');
  const [departmentId, setDepartmentId] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  const register = useRegisterStaff();
  const branch = useBranchChoice();
  // The top-nav selection is only a convenience default; the modal owns its selection.
  const [branchId, setBranchId] = useState(() => useBranchStore.getState().selectedBranchId);
  const departments = useSearchDepartments({ page: 1, limit: 100, sortBy: 'name', sortDirection: 'asc' });
  const departmentOptions = (departments.data?.data ?? [])
    .filter((d) => d.id != null)
    .map((d) => ({ value: String(d.id), label: d.name ?? 'Department' }));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (register.isPending) return;

    const next: Errors = {};
    if (!firstName.trim()) next.firstName = 'First name is required.';
    if (!lastName.trim()) next.lastName = 'Last name is required.';
    if (!email.trim()) next.email = 'Email is required.';
    else if (!EMAIL.test(email.trim())) next.email = 'Enter a valid email address.';
    if (branch.isSuperAdmin && !branchId) next.branch = 'Choose the branch this staff member belongs to.';
    setErrors(next);
    if (Object.keys(next).length) return;

    try {
      await register.mutateAsync({
        firstName: firstName.trim(),
        middleName: middleName.trim() || undefined,
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        staffRole,
        employmentType,
        departmentId: departmentId ? Number(departmentId) : undefined,
        // Branch admins are scoped by the server; Superadmins send the form's explicit branch.
        branchId: branch.isSuperAdmin && branchId ? Number(branchId) : undefined,
      });
      toast.success('Staff registered. Their login details are on the way by email.');
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not register this staff member.'));
    }
  };

  return (
    <Modal
      title="Add Staff"
      description="A staff ID and secure temporary password are generated and emailed automatically. Select Principal to create a principal who can later be assigned to a branch."
      onClose={() => !register.isPending && onClose()}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={register.isPending}
            className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="add-staff-form"
            disabled={register.isPending}
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-3.5 py-2 text-[12px] font-bold text-white transition hover:bg-[#2348c5] disabled:opacity-60"
          >
            {register.isPending && <Loader2 size={14} className="animate-spin" />}
            {register.isPending ? 'Saving...' : 'Add Staff'}
          </button>
        </>
      }
    >
      <form id="add-staff-form" onSubmit={submit} noValidate className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField label="First name" value={firstName} onChange={setFirstName} error={errors.firstName} required autoFocus />
        <TextField label="Last name" value={lastName} onChange={setLastName} error={errors.lastName} required />
        <TextField label="Middle name" value={middleName} onChange={setMiddleName} />
        <TextField label="Phone" value={phone} onChange={setPhone} />
        <div className="sm:col-span-2">
          <TextField label="Email" value={email} onChange={setEmail} error={errors.email} required placeholder="name@school.com" />
        </div>
        <SelectField
          label="Role"
          required
          value={staffRole}
          onChange={(v) => setStaffRole(v as StaffRole)}
          options={StaffRole_VALUES.map((v) => ({ value: v, label: ROLE_LABELS[v] }))}
        />
        <SelectField
          label="Employment"
          value={employmentType}
          onChange={(v) => setEmploymentType(v as EmploymentType)}
          options={EmploymentType_VALUES.map((v) => ({ value: v, label: EMPLOYMENT_LABELS[v] }))}
        />
        {branch.isSuperAdmin && (
          <div className="sm:col-span-2">
            <BranchSelect
              value={branchId}
              onChange={(value) => { setBranchId(value); setErrors((current) => ({ ...current, branch: undefined })); }}
              required
              error={errors.branch}
              hint="The staff account and profile will be created under this branch."
            />
          </div>
        )}
        <div className="sm:col-span-2">
          <SelectField
            label="Department"
            value={departmentId}
            onChange={setDepartmentId}
            placeholder={departments.isPending ? 'Loading departments…' : 'No department'}
            options={departmentOptions}
          />
        </div>
      </form>
    </Modal>
  );
}
