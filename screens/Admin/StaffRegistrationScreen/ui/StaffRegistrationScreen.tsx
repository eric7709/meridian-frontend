'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, ShieldCheck, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { useRegisterStaff } from '@/features/staff/hooks/useRegisterStaff';
import { useSearchDepartments } from '@/features/department/hooks/useSearchDepartments';
import { useBranchChoice } from '@/features/branch';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';
import BranchSelect from '@/shared/ui/BranchSelect';
import { SelectField, TextField } from '@/shared/ui/FormFields';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { NIGERIAN_STATES, RELIGIONS } from '@/screens/Admin/StudentRegistrationScreen/utils/constants';
import { getErrorMessage } from '@/shared/utils/apiError';
import { EmploymentType_VALUES, StaffRole_VALUES, type EmploymentType, type StaffRole } from '@/features/staff/types';

const ROLE_LABELS: Record<StaffRole, string> = { TEACHER: 'Teacher', ADMIN: 'Admin', IT_SUPPORT: 'IT Support', PRINCIPAL: 'Principal' };
const EMPLOYMENT_LABELS: Record<EmploymentType, string> = { FULL_TIME: 'Full-time', PART_TIME: 'Part-time', CONTRACT: 'Contract' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const inputClass = 'h-11 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#9AA3B2] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/10';

export default function StaffRegistrationScreen() {
  const router = useRouter();
  const register = useRegisterStaff();
  const branch = useBranchChoice();
  const [branchId, setBranchId] = useState(() => useBranchStore.getState().selectedBranchId || '');
  const departments = useSearchDepartments({ page: 1, limit: 100, sortBy: 'name', sortDirection: 'asc' });
  const [form, setForm] = useState({ firstName: '', middleName: '', lastName: '', email: '', phone: '', staffRole: 'TEACHER' as StaffRole, employmentType: 'FULL_TIME' as EmploymentType, departmentId: '', nationality: 'Nigerian', stateOfOrigin: '', lgaOfOrigin: '', religion: '', homeAddress: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (register.isPending) return;
    const next: Record<string, string> = {};
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!EMAIL.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (branch.isSuperAdmin && !branchId) next.branch = 'Choose the branch this staff member belongs to.';
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    try {
      await register.mutateAsync({
        firstName: form.firstName.trim(), middleName: form.middleName.trim() || undefined,
        lastName: form.lastName.trim(), email: form.email.trim(), phone: form.phone.trim() || undefined,
        staffRole: form.staffRole, employmentType: form.employmentType,
        departmentId: form.departmentId ? Number(form.departmentId) : undefined,
        nationality: form.nationality.trim() || undefined, stateOfOrigin: form.stateOfOrigin || undefined,
        lgaOfOrigin: form.lgaOfOrigin.trim() || undefined, religion: form.religion || undefined,
        homeAddress: form.homeAddress.trim() || undefined,
        branchId: branch.isSuperAdmin ? Number(branchId) : undefined,
      });
      toast.success('Staff registered. Their login details will be sent by email.');
      router.push('/admin/staff');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not register this staff member.'));
    }
  };

  const departmentOptions = (departments.data?.data ?? []).filter((item) => item.id != null).map((item) => ({ value: String(item.id), label: item.name ?? 'Department' }));

  return (
    <div className="space-y-5 font-sans text-[#14213D]">
      <Link href="/admin/staff" className="inline-flex items-center gap-2 text-[12px] font-bold text-[#2F5BEA] hover:underline"><ArrowLeft size={15}/> Back to Staff Directory</Link>
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#2F5BEA]"><UserPlus size={22}/></div>
        <div><h1 className="text-2xl font-extrabold tracking-tight">Register Staff</h1><p className="mt-1 max-w-2xl text-[13px] text-[#5B6475]">Enter the staff member's details. Their staff number and secure login credentials are generated automatically.</p></div>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
          <div className="border-b border-[#EEF0F4] px-5 py-4"><h2 className="text-sm font-bold">Personal and contact information</h2><p className="mt-1 text-xs text-[#7A8495]">Basic details used for the staff profile and login account.</p></div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
            <TextField label="First name" value={form.firstName} onChange={(value) => set('firstName', value)} error={errors.firstName} required />
            <TextField label="Middle name" value={form.middleName} onChange={(value) => set('middleName', value)} />
            <TextField label="Last name" value={form.lastName} onChange={(value) => set('lastName', value)} error={errors.lastName} required />
            <div className="sm:col-span-2"><TextField label="Email address" value={form.email} onChange={(value) => set('email', value)} error={errors.email} required placeholder="name@school.com" /></div>
            <TextField label="Phone number" value={form.phone} onChange={(value) => set('phone', value)} placeholder="Optional" />
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
          <div className="border-b border-[#EEF0F4] px-5 py-4"><h2 className="text-sm font-bold">Address and background</h2><p className="mt-1 text-xs text-[#7A8495]">Residential address and personal background details, similar to student registration.</p></div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <TextField label="Nationality" value={form.nationality} onChange={(value) => set('nationality', value)} placeholder="e.g. Nigerian" />
            <SearchableSelect label="State of origin" options={NIGERIAN_STATES} value={form.stateOfOrigin} onChange={(value) => set('stateOfOrigin', value)} placeholder="Select state..." searchPlaceholder="Search states..." />
            <TextField label="Local government area" value={form.lgaOfOrigin} onChange={(value) => set('lgaOfOrigin', value)} placeholder="e.g. Ikeja" />
            <SearchableSelect label="Religion" options={RELIGIONS} value={form.religion} onChange={(value) => set('religion', value)} placeholder="Select religion..." searchPlaceholder="Search religion..." />
            <div className="sm:col-span-2"><label className="mb-1.5 block text-xs font-semibold text-[#4B5565]">Residential address</label><textarea value={form.homeAddress} onChange={(event) => set('homeAddress', event.target.value)} rows={3} placeholder="House number, street, town, city" className={`${inputClass} h-auto min-h-20 py-2.5`} /></div>
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
          <div className="border-b border-[#EEF0F4] px-5 py-4"><h2 className="text-sm font-bold">Employment information</h2><p className="mt-1 text-xs text-[#7A8495]">Assign the staff role, employment type, branch and department.</p></div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
            <SelectField label="Staff role" required value={form.staffRole} onChange={(value) => set('staffRole', value)} options={StaffRole_VALUES.map((value) => ({ value, label: ROLE_LABELS[value] }))}/>
            <SelectField label="Employment type" value={form.employmentType} onChange={(value) => set('employmentType', value)} options={EmploymentType_VALUES.map((value) => ({ value, label: EMPLOYMENT_LABELS[value] }))}/>
            {branch.isSuperAdmin && <div className="sm:col-span-2"><BranchSelect value={branchId} onChange={(value) => { setBranchId(value); setErrors((current) => ({ ...current, branch: '' })); }} required error={errors.branch} hint="The staff profile and login account will be created under this branch."/></div>}
            <div className="sm:col-span-2"><SelectField label="Department" value={form.departmentId} onChange={(value) => set('departmentId', value)} placeholder={departments.isPending ? 'Loading departments…' : 'No department'} options={departmentOptions}/></div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-[11px] text-[#697386]"><ShieldCheck size={15} className="text-[#2F5BEA]"/> Login ID and temporary password are generated and emailed automatically.</p>
          <div className="flex items-center gap-2"><button type="button" onClick={() => router.push('/admin/staff')} disabled={register.isPending} className="h-10 rounded-lg border border-[#E6E9F0] px-4 text-xs font-semibold text-[#14213D] hover:bg-slate-50">Cancel</button><button type="submit" disabled={register.isPending} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#2F5BEA] px-5 text-xs font-bold text-white hover:bg-[#2549C4] disabled:opacity-60">{register.isPending && <Loader2 size={14} className="animate-spin"/>}{register.isPending ? 'Registering…' : 'Register Staff'}</button></div>
        </div>
      </form>
    </div>
  );
}
