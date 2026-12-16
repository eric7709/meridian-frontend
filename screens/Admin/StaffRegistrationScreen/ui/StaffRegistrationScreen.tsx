'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, ShieldCheck, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { useRegisterStaff } from '@/features/staff/hooks/useRegisterStaff';
import { useGetStaff } from '@/features/staff/hooks/useGetStaff';
import { useSetStaffImage } from '@/features/staff/hooks/useSetStaffImage';
import { useUpdateStaff } from '@/features/staff/hooks/useUpdateStaff';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';
import { useBranchChoice } from '@/features/branch';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import BranchSelect from '@/shared/ui/BranchSelect';
import { SelectField, TextField } from '@/shared/ui/FormFields';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import ImagePicker from '@/shared/ui/ImagePicker';
import { NIGERIAN_STATES, RELIGIONS } from '@/screens/Admin/StudentRegistrationScreen/utils/constants';
import { getErrorMessage } from '@/shared/utils/apiError';
import { emptyOriginResidence, originResidenceFrom, trimOriginResidence, validateOriginResidence } from '@/shared/utils/originResidence';
import { EmploymentType_VALUES, StaffRole_VALUES, type EmploymentType, type StaffRole } from '@/features/staff/types';

const ROLE_LABELS: Record<StaffRole, string> = { TEACHER: 'Teacher', ADMIN: 'Admin', IT_SUPPORT: 'IT Support', PRINCIPAL: 'Principal' };
/** Only a superadmin can register one: an account with no branch and the whole school in view. */
const SUPER_ADMIN_ROLE = 'SUPERADMIN' as const;
type FormRole = StaffRole | typeof SUPER_ADMIN_ROLE;
const EMPLOYMENT_LABELS: Record<EmploymentType, string> = { FULL_TIME: 'Full-time', PART_TIME: 'Part-time', CONTRACT: 'Contract' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const inputClass = 'h-11 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#9AA3B2] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/10';

/** Registers a new staff member, or edits an existing one when `staffId` is given. */
export default function StaffRegistrationScreen({ staffId }: { staffId?: number }) {
  const router = useRouter();
  const editing = staffId != null;
  const register = useRegisterStaff();
  const update = useUpdateStaff();
  const setStaffImage = useSetStaffImage();
  const existing = useGetStaff(staffId);
  const pending = register.isPending || update.isPending || setStaffImage.isPending;
  const branch = useBranchChoice();
  const [branchId, setBranchId] = useState(() => useBranchStore.getState().selectedBranchId || '');
  const departments = useSearchDepartments({ page: 1, limit: 100, sortBy: 'name', sortDirection: 'asc' });
  const [form, setForm] = useState({ firstName: '', middleName: '', lastName: '', email: '', phone: '', staffRole: 'TEACHER' as FormRole, employmentType: 'FULL_TIME' as EmploymentType, departmentId: '', imageUrl: '', ...emptyOriginResidence() });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fullName, setFullName] = useState('');

  // Fill the form from the saved record once it has loaded.
  useEffect(() => {
    const row = existing.data;
    if (!editing || !row) return;
    setFullName(row.userFullName ?? '');
    setForm({
      firstName: '', middleName: '', lastName: '', email: row.userEmail ?? '', phone: row.phone ?? '',
      staffRole: (row.staffRole ?? 'TEACHER') as StaffRole, employmentType: (row.employmentType ?? 'FULL_TIME') as EmploymentType,
      departmentId: row.departmentId != null ? String(row.departmentId) : '', imageUrl: row.imageUrl ?? '', ...originResidenceFrom(row),
    });
  }, [editing, existing.data]);

  const isSuperAdminAccount = form.staffRole === SUPER_ADMIN_ROLE;

  /** Admins sit in Senate and IT support in IT; teachers must pick an academic department themselves. */
  const suggestedDepartment = (role: string) => {
    const unit = role === 'IT_SUPPORT' ? 'it' : role === 'ADMIN' || role === 'PRINCIPAL' ? 'senate' : '';
    if (!unit) return '';
    const match = (departments.data?.data ?? []).find((item) => item.id != null && (item.name ?? '').trim().toLowerCase() === unit);
    return match?.id != null ? String(match.id) : '';
  };

  const set = (key: keyof typeof form, value: string) => {
    if (key === 'staffRole') {
      // only fill the department in for the person: never overwrite one they chose
      setForm((current) => ({ ...current, staffRole: value as FormRole, departmentId: current.departmentId || suggestedDepartment(value) }));
      setErrors((current) => ({ ...current, staffRole: '', departmentId: '' }));
      return;
    }
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const originErrors = validateOriginResidence(form);
    const departmentRequired = !isSuperAdminAccount;
    if (editing) {
      const editErrors: Record<string, string> = { ...originErrors };
      if (departmentRequired && !form.departmentId) editErrors.departmentId = 'Select a department.';
      setErrors(editErrors);
      if (Object.values(editErrors).some(Boolean)) { toast.error('Please fix the highlighted fields.'); return; }
      try {
        await update.mutateAsync({
          id: staffId,
          payload: {
            employmentType: form.employmentType,
            departmentId: form.departmentId ? Number(form.departmentId) : undefined,
            phone: form.phone.trim() || undefined,
            ...trimOriginResidence(form),
          },
        });
        // the photo is its own call: it only goes out when it actually changed
        if (form.imageUrl !== (existing.data?.imageUrl ?? '')) {
          await setStaffImage.mutateAsync({ id: staffId, imageUrl: form.imageUrl });
        }
        toast.success('Staff details updated.');
        router.push('/admin/staff');
      } catch (error) {
        toast.error(getErrorMessage(error, 'Could not update this staff member.'));
      }
      return;
    }
    const next: Record<string, string> = { ...originErrors };
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!EMAIL.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (departmentRequired && !form.departmentId) next.departmentId = 'Select a department.';
    if (branch.isSuperAdmin && !isSuperAdminAccount && !branchId) next.branch = 'Choose the branch this staff member belongs to.';
    setErrors(next);
    if (Object.values(next).some(Boolean)) { toast.error('Please fix the highlighted fields.'); return; }

    try {
      await register.mutateAsync({
        firstName: form.firstName.trim(), middleName: form.middleName.trim() || undefined,
        lastName: form.lastName.trim(), email: form.email.trim(), phone: form.phone.trim() || undefined,
        // a Super Administrator's staff profile carries the Admin role; `superAdmin` makes the account one
        staffRole: isSuperAdminAccount ? 'ADMIN' : (form.staffRole as StaffRole), superAdmin: isSuperAdminAccount || undefined,
        employmentType: form.employmentType,
        departmentId: form.departmentId ? Number(form.departmentId) : undefined,
        imageUrl: form.imageUrl || undefined,
        ...trimOriginResidence(form),
        branchId: branch.isSuperAdmin && !isSuperAdminAccount ? Number(branchId) : undefined,
      });
      toast.success('Staff registered. Their login details will be sent by email.');
      router.push(isSuperAdminAccount ? '/superadmin/administrators' : '/admin/staff');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not register this staff member.'));
    }
  };

  const departmentOptions = (departments.data?.data ?? []).filter((item) => item.id != null).map((item) => ({ value: String(item.id), label: item.name ?? 'Department' }));

  return (
    <div className="space-y-5 font-sans text-[#14213D]">
      <div className="rounded-xl border border-[#E6E9F0] bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#2F5BEA]"><UserPlus size={21}/></div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">{editing ? 'Edit Staff' : 'Register Staff'}</h1>
              <p className="mt-1 max-w-2xl text-xs text-[#5B6475]">{editing ? 'Update this staff member\'s details. Name, email and role belong to their login account and stay as they are.' : 'Enter the staff member\'s details. Their staff number and secure login credentials are generated automatically.'}</p>
            </div>
          </div>
          <Link href="/admin/staff" className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3.5 text-[12px] font-bold text-[#2F5BEA] transition hover:bg-[#F7F9FF]"><ArrowLeft size={14}/> Back to Staff Directory</Link>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
          <div className="border-b border-[#EEF0F4] px-5 py-4"><h2 className="text-sm font-bold">Personal and contact information</h2><p className="mt-1 text-xs text-[#7A8495]">Basic details used for the staff profile and login account.</p></div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2 lg:col-span-3">
              <ImagePicker folder="staff" label="Staff photo" hint="Optional. JPG, PNG or WebP, up to 5 MB." value={form.imageUrl} onChange={(url) => setForm((current) => ({ ...current, imageUrl: url }))} name={editing ? fullName : `${form.firstName} ${form.lastName}`} />
            </div>
            {editing ? (
              <>
                <div className="sm:col-span-2 lg:col-span-3"><TextField label="Full name" value={fullName} onChange={() => {}} disabled /></div>
                <div className="sm:col-span-2"><TextField label="Email address" value={form.email} onChange={() => {}} disabled /></div>
              </>
            ) : (
              <>
                <TextField label="First name" value={form.firstName} onChange={(value) => set('firstName', value)} error={errors.firstName} required />
                <TextField label="Middle name" value={form.middleName} onChange={(value) => set('middleName', value)} />
                <TextField label="Last name" value={form.lastName} onChange={(value) => set('lastName', value)} error={errors.lastName} required />
                <div className="sm:col-span-2"><TextField label="Email address" value={form.email} onChange={(value) => set('email', value)} error={errors.email} required placeholder="name@school.com" /></div>
              </>
            )}
            <TextField label="Phone number" value={form.phone} onChange={(value) => set('phone', value)} placeholder="Optional" />
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
          <div className="border-b border-[#EEF0F4] px-5 py-4"><h2 className="text-sm font-bold">Address and background</h2><p className="mt-1 text-xs text-[#7A8495]">Where the staff member comes from and where they live now. All fields are required.</p></div>
          <div className="space-y-6 p-5">
            <div className="space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#2F5BEA]">Origin details</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <TextField label="Nationality" value={form.nationality} onChange={(value) => set('nationality', value)} error={errors.nationality} required placeholder="e.g. Nigerian" />
                <SearchableSelect label="State of origin" options={NIGERIAN_STATES} value={form.stateOfOrigin} onChange={(value) => set('stateOfOrigin', value)} placeholder="Select state..." searchPlaceholder="Search states..." required error={errors.stateOfOrigin} />
                <TextField label="Local government area (LGA)" value={form.lgaOfOrigin} onChange={(value) => set('lgaOfOrigin', value)} error={errors.lgaOfOrigin} required placeholder="e.g. Ikeja" />
                <TextField label="Hometown (town / village)" value={form.hometown} onChange={(value) => set('hometown', value)} error={errors.hometown} required placeholder="e.g. Nnewi" />
                <TextField label="Place of birth" value={form.placeOfBirth} onChange={(value) => set('placeOfBirth', value)} error={errors.placeOfBirth} required placeholder="e.g. Lagos" />
                <SearchableSelect label="Religion" options={RELIGIONS} value={form.religion} onChange={(value) => set('religion', value)} placeholder="Select religion..." searchPlaceholder="Search religion..." required error={errors.religion} />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#2F5BEA]">Residential details</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <SearchableSelect label="State of residence" options={NIGERIAN_STATES} value={form.residentialState} onChange={(value) => set('residentialState', value)} placeholder="Select state..." searchPlaceholder="Search states..." required error={errors.residentialState} />
                <TextField label="LGA of residence" value={form.residentialLga} onChange={(value) => set('residentialLga', value)} error={errors.residentialLga} required placeholder="e.g. Ikeja" />
                <TextField label="City / town of residence" value={form.residentialCity} onChange={(value) => set('residentialCity', value)} error={errors.residentialCity} required placeholder="e.g. Ikeja" />
              </div>
              <div>
                <label htmlFor="staff-home-address" className="mb-1.5 block text-[12px] font-medium text-[#5B6475]">Residential address<span aria-hidden="true" className="text-[#C62828]"> *</span></label>
                <textarea id="staff-home-address" value={form.homeAddress} onChange={(event) => set('homeAddress', event.target.value)} rows={3} aria-invalid={!!errors.homeAddress} placeholder="House number, street, area" className={`${inputClass} h-auto min-h-20 py-2.5 ${errors.homeAddress ? 'border-[#C62828] focus:border-[#C62828] focus:ring-[#C62828]/20' : ''}`} />
                {errors.homeAddress && <p role="alert" className="mt-1 text-[11px] font-medium text-[#C62828]">{errors.homeAddress}</p>}
              </div>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
          <div className="border-b border-[#EEF0F4] px-5 py-4"><h2 className="text-sm font-bold">Employment information</h2><p className="mt-1 text-xs text-[#7A8495]">Assign the staff role, employment type, branch and department.</p></div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <SelectField label="Staff role" required disabled={editing} value={form.staffRole} onChange={(value) => set('staffRole', value)} options={[...StaffRole_VALUES, ...(branch.isSuperAdmin && !editing ? [SUPER_ADMIN_ROLE] : [])].map((value) => ({ value, label: value === SUPER_ADMIN_ROLE ? 'Super Administrator' : ROLE_LABELS[value] }))}/>
            <SelectField label="Employment type" value={form.employmentType} onChange={(value) => set('employmentType', value)} options={EmploymentType_VALUES.map((value) => ({ value, label: EMPLOYMENT_LABELS[value] }))}/>
            {branch.isSuperAdmin && !editing && !isSuperAdminAccount && <div className="sm:col-span-2"><BranchSelect value={branchId} onChange={(value) => { setBranchId(value); setErrors((current) => ({ ...current, branch: '' })); }} required error={errors.branch} hint="The staff profile and login account will be created under this branch."/></div>}
            <div className="sm:col-span-2"><SelectField label="Department" required={!isSuperAdminAccount} error={errors.departmentId} value={form.departmentId} onChange={(value) => set('departmentId', value)} placeholder={departments.isPending ? 'Loading departments…' : 'Select department…'} options={departmentOptions}/></div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-[11px] text-[#697386]"><ShieldCheck size={15} className="text-[#2F5BEA]"/> {editing ? 'Saving updates the staff record only; their login is unchanged.' : 'Login ID and temporary password are generated and emailed automatically.'}</p>
          <div className="flex items-center gap-2"><button type="button" onClick={() => router.push('/admin/staff')} disabled={pending} className="h-10 rounded-lg border border-[#E6E9F0] px-4 text-xs font-semibold text-[#14213D] hover:bg-slate-50">Cancel</button><button type="submit" disabled={pending || (editing && !existing.data)} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2F5BEA] px-5 text-xs font-bold text-white hover:bg-[#2549C4] disabled:opacity-60">{pending && <Loader2 size={14} className="animate-spin"/>}{editing ? (pending ? 'Saving…' : 'Save changes') : (pending ? 'Registering…' : 'Register Staff')}</button></div>
        </div>
      </form>
    </div>
  );
}
