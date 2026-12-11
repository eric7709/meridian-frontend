'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useRegisterStudent } from '@/features/student/hooks';
import { useSearchDepartments } from '@/features/department';
import { getErrorMessage } from '@/shared/utils/apiError';
import StudentRegistrationHeader from './StudentRegistrationHeader';
import StudentRegistrationPersonalInfo from './StudentRegistrationPersonalInfo';
import StudentRegistrationAdmissionInfo from './StudentRegistrationAdmissionInfo';
import StudentRegistrationOriginInfo from './StudentRegistrationOriginInfo';
import StudentRegistrationHealthInfo from './StudentRegistrationHealthInfo';
import StudentRegistrationGuardianInfo from './StudentRegistrationGuardianInfo';
import StudentRegistrationActions from './StudentRegistrationActions';
import type { FieldChange, FormErrors, GuardianForm, StudentRegistrationForm } from '../utils/types';

let guardianCounter = 0;
const newGuardian = (): GuardianForm => ({ key: `g${++guardianCounter}`, title: 'FATHER', fullName: '', phone: '', email: '' });

const initialForm = (): StudentRegistrationForm => ({
  email: '', firstName: '', middleName: '', lastName: '', gender: '', dateOfBirth: '', phone: '',
  departmentId: '',
  nationality: 'Nigerian', stateOfOrigin: '', lgaOfOrigin: '', religion: '', homeAddress: '',
  bloodGroup: '', genotype: '', medicalNotes: '', previousSchool: '',
  guardians: [newGuardian()],
});

export default function StudentRegistrationScreen() {
  const router = useRouter();
  const registerStudent = useRegisterStudent();
  const departments = useSearchDepartments({ page: 1, limit: 100, sortBy: 'name', sortDirection: 'asc' });
  const [form, setForm] = useState<StudentRegistrationForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState('');

  const departmentOptions = useMemo(
    () => (departments.data?.data ?? []).filter((d) => d.id != null && d.type !== 'STAFF_ONLY').map((d) => ({ value: String(d.id), label: d.name ?? `Department ${d.id}`, code: d.code })),
    [departments.data],
  );

  const clearError = (key: string) => setErrors((prev) => { if (!prev[key]) return prev; const next = { ...prev }; delete next[key]; return next; });

  const handleChange: FieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    clearError(field);
  };

  const changeGuardian = (key: string, field: keyof GuardianForm, value: string) => {
    setForm((prev) => ({ ...prev, guardians: prev.guardians.map((g) => (g.key === key ? { ...g, [field]: value } : g)) }));
    setErrors((prev) => {
      const index = form.guardians.findIndex((g) => g.key === key);
      const next = { ...prev };
      delete next[`guardian.${index}.${field}`];
      delete next.guardians;
      return next;
    });
  };

  const validate = () => {
    const next: FormErrors = {};
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.gender) next.gender = 'Select a gender.';
    if (!form.dateOfBirth) next.dateOfBirth = 'Date of birth is required.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    form.guardians.forEach((g, i) => {
      if (!g.fullName.trim()) next[`guardian.${i}.fullName`] = 'Name is required.';
      if (!g.phone.trim()) next[`guardian.${i}.phone`] = 'Phone number is required.';
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (registerStudent.isPending || !validate()) return;
    setApiError('');
    const optional = (value: string) => value.trim() || undefined;
    try {
      const student = await registerStudent.mutateAsync({
        email: form.email.trim(),
        firstName: form.firstName.trim(),
        middleName: optional(form.middleName),
        lastName: form.lastName.trim(),
        gender: form.gender.toUpperCase() as 'MALE' | 'FEMALE',
        dob: form.dateOfBirth,
        phone: optional(form.phone),
        departmentId: form.departmentId ? Number(form.departmentId) : undefined,
        admissionYear: new Date().getFullYear(),
        nationality: optional(form.nationality),
        stateOfOrigin: optional(form.stateOfOrigin),
        lgaOfOrigin: optional(form.lgaOfOrigin),
        religion: optional(form.religion),
        homeAddress: optional(form.homeAddress),
        bloodGroup: optional(form.bloodGroup),
        genotype: optional(form.genotype),
        medicalNotes: optional(form.medicalNotes),
        previousSchool: optional(form.previousSchool),
        guardians: form.guardians.map((g) => ({ title: g.title, fullName: g.fullName.trim(), phone: g.phone.trim(), email: optional(g.email) })),
      });
      toast.success(`Registered. Admission number ${student.studentNo}. Login details were sent to ${form.email.trim()}.`);
      router.push('/admin/students');
    } catch (error) {
      setApiError(getErrorMessage(error, 'Student registration failed.'));
    }
  };

  return (
    <form autoComplete="off" onSubmit={(event) => event.preventDefault()} data-form-type="other" className="min-h-full font-sans text-slate-800">
      <div className="mx-auto space-y-4">
        <StudentRegistrationHeader />
        <StudentRegistrationPersonalInfo form={form} errors={errors} onChange={handleChange} />
        <StudentRegistrationAdmissionInfo form={form} errors={errors} departments={departmentOptions} loadingDepartments={departments.isPending} onChange={handleChange} />
        <StudentRegistrationOriginInfo form={form} onChange={handleChange} />
        <StudentRegistrationHealthInfo form={form} onChange={handleChange} />
        <StudentRegistrationGuardianInfo
          guardians={form.guardians}
          errors={errors}
          onAdd={() => setForm((prev) => ({ ...prev, guardians: [...prev.guardians, { ...newGuardian(), title: 'MOTHER' }] }))}
          onRemove={(key) => setForm((prev) => ({ ...prev, guardians: prev.guardians.filter((g) => g.key !== key) }))}
          onChange={changeGuardian}
        />
        {apiError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{apiError}</p>}
        <StudentRegistrationActions isSubmitting={registerStudent.isPending} onCancel={() => router.push('/admin/students')} onSubmit={handleSubmit} />
      </div>
    </form>
  );
}
