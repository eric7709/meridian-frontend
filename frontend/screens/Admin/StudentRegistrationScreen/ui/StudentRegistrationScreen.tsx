'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useGetStudent, useRegisterStudent, useSetStudentImage, useUpdateStudent } from '@/features/student/hooks';
import { useSearchDepartments } from '@/features/department';
import { useBranchChoice } from '@/features/branch';
import { getErrorMessage } from '@/shared/utils/apiError';
import StudentRegistrationHeader from './StudentRegistrationHeader';
import StudentRegistrationPersonalInfo from './StudentRegistrationPersonalInfo';
import StudentRegistrationAdmissionInfo from './StudentRegistrationAdmissionInfo';
import StudentRegistrationOriginInfo from './StudentRegistrationOriginInfo';
import StudentRegistrationHealthInfo from './StudentRegistrationHealthInfo';
import StudentRegistrationGuardianInfo from './StudentRegistrationGuardianInfo';
import StudentRegistrationActions from './StudentRegistrationActions';
import { validateOriginResidence } from '@/shared/utils/originResidence';
import type { FieldChange, FormErrors, GuardianForm, StudentRegistrationForm } from '../utils/types';

let guardianCounter = 0;
const newGuardian = (): GuardianForm => ({ key: `g${++guardianCounter}`, title: 'FATHER', fullName: '', phone: '', email: '' });

const initialForm = (): StudentRegistrationForm => ({
  email: '', firstName: '', middleName: '', lastName: '', gender: '', dateOfBirth: '', phone: '',
  departmentId: '',
  nationality: 'Nigerian', stateOfOrigin: '', lgaOfOrigin: '', religion: '', homeAddress: '',
  hometown: '', placeOfBirth: '', residentialState: '', residentialLga: '', residentialCity: '',
  bloodGroup: '', genotype: '', medicalNotes: '', previousSchool: '', imageUrl: '',
  guardians: [newGuardian()],
});

interface StudentRegistrationScreenProps {
  studentId?: number;
}

export default function StudentRegistrationScreen({ studentId }: StudentRegistrationScreenProps) {
  const router = useRouter();
  const registerStudent = useRegisterStudent();
  const updateStudent = useUpdateStudent();
  const setStudentImage = useSetStudentImage();
  const student = useGetStudent(studentId);
  const departments = useSearchDepartments({ page: 1, limit: 100, sortBy: 'name', sortDirection: 'asc' });
  // A superadmin chooses which branch the new student belongs to; a branch admin's own branch is used automatically.
  const branch = useBranchChoice();
  const [form, setForm] = useState<StudentRegistrationForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [apiError, setApiError] = useState('');
  const [loadedStudentId, setLoadedStudentId] = useState<number>();

  useEffect(() => {
    const data = student.data;
    if (!studentId || !data || loadedStudentId === studentId) return;

    const nameParts = (data.userFullName ?? '').trim().split(/\s+/).filter(Boolean);
    const guardians = data.guardians?.map((guardian) => ({
      ...newGuardian(),
      title: guardian.title ?? 'GUARDIAN',
      fullName: guardian.fullName ?? '',
      phone: guardian.phone ?? '',
      email: guardian.email ?? '',
      occupation: guardian.occupation,
      address: guardian.address,
    }));
    setForm({
      ...initialForm(),
      email: data.userEmail ?? '',
      firstName: nameParts[0] ?? '',
      middleName: nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : '',
      lastName: nameParts.length > 1 ? nameParts[nameParts.length - 1] : '',
      gender: data.gender === 'MALE' ? 'male' : data.gender === 'FEMALE' ? 'female' : '',
      dateOfBirth: data.dob ?? '',
      phone: data.phone ?? '',
      departmentId: data.departmentId == null ? '' : String(data.departmentId),
      nationality: data.nationality ?? '',
      stateOfOrigin: data.stateOfOrigin ?? '',
      lgaOfOrigin: data.lgaOfOrigin ?? '',
      religion: data.religion ?? '',
      homeAddress: data.homeAddress ?? '',
      hometown: data.hometown ?? '',
      placeOfBirth: data.placeOfBirth ?? '',
      residentialState: data.residentialState ?? '',
      residentialLga: data.residentialLga ?? '',
      residentialCity: data.residentialCity ?? '',
      bloodGroup: data.bloodGroup ?? '',
      genotype: data.genotype ?? '',
      medicalNotes: data.medicalNotes ?? '',
      previousSchool: data.previousSchool ?? '',
      imageUrl: data.imageUrl ?? '',
      guardians: guardians?.length ? guardians : [{
        ...newGuardian(),
        title: 'GUARDIAN',
        fullName: data.guardianName ?? '',
        phone: data.guardianPhone ?? '',
      }],
    });
    setLoadedStudentId(studentId);
  }, [student.data, studentId, loadedStudentId]);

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
    if (!form.departmentId) next.departmentId = 'Select a department.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    Object.assign(next, validateOriginResidence(form));
    if (!studentId && branch.missing) next.branch = 'Choose the branch this student belongs to.';
    form.guardians.forEach((g, i) => {
      if (!g.fullName.trim()) next[`guardian.${i}.fullName`] = 'Name is required.';
      if (!g.phone.trim()) next[`guardian.${i}.phone`] = 'Phone number is required.';
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (isSubmitting || !validate()) return;
    setApiError('');
    try {
      const guardians = form.guardians.map((guardian) => ({
        title: guardian.title,
        fullName: guardian.fullName.trim(),
        phone: guardian.phone.trim(),
        email: guardian.email.trim(),
        occupation: guardian.occupation,
        address: guardian.address,
      }));

      if (studentId) {
        await updateStudent.mutateAsync({
          id: studentId,
          payload: {
            firstName: form.firstName.trim(),
            middleName: form.middleName.trim(),
            lastName: form.lastName.trim(),
            email: form.email.trim(),
            gender: form.gender === 'male' ? 'MALE' : 'FEMALE',
            dob: form.dateOfBirth,
            phone: form.phone,
            departmentId: Number(form.departmentId),
            nationality: form.nationality.trim(),
            stateOfOrigin: form.stateOfOrigin.trim(),
            lgaOfOrigin: form.lgaOfOrigin.trim(),
            religion: form.religion.trim(),
            homeAddress: form.homeAddress.trim(),
            hometown: form.hometown.trim(),
            placeOfBirth: form.placeOfBirth.trim(),
            residentialState: form.residentialState.trim(),
            residentialLga: form.residentialLga.trim(),
            residentialCity: form.residentialCity.trim(),
            bloodGroup: form.bloodGroup,
            genotype: form.genotype,
            medicalNotes: form.medicalNotes,
            previousSchool: form.previousSchool,
            guardians,
          },
        });
        // the photo is its own call: it only goes out when it actually changed
        if (form.imageUrl !== (student.data?.imageUrl ?? '')) {
          await setStudentImage.mutateAsync({ id: studentId, imageUrl: form.imageUrl });
        }
        toast.success('Student details updated.');
        router.push(`/admin/students/${studentId}`);
      } else {
        const registered = await registerStudent.mutateAsync({
          branchId: branch.scope,
          payload: {
          email: form.email.trim(),
          firstName: form.firstName.trim(),
          middleName: form.middleName.trim() || undefined,
          lastName: form.lastName.trim(),
          gender: form.gender === 'male' ? 'MALE' : 'FEMALE',
          dob: form.dateOfBirth,
          phone: form.phone.trim() || undefined,
          departmentId: Number(form.departmentId),
          imageUrl: form.imageUrl || undefined,
          admissionYear: new Date().getFullYear(),
          nationality: form.nationality.trim(),
          stateOfOrigin: form.stateOfOrigin.trim(),
          lgaOfOrigin: form.lgaOfOrigin.trim(),
          hometown: form.hometown.trim(),
          placeOfBirth: form.placeOfBirth.trim(),
          religion: form.religion.trim(),
          homeAddress: form.homeAddress.trim(),
          residentialCity: form.residentialCity.trim(),
          residentialLga: form.residentialLga.trim(),
          residentialState: form.residentialState.trim(),
          bloodGroup: form.bloodGroup.trim() || undefined,
          genotype: form.genotype.trim() || undefined,
          medicalNotes: form.medicalNotes.trim() || undefined,
          previousSchool: form.previousSchool.trim() || undefined,
          guardians: guardians.map((guardian) => ({
            ...guardian,
            email: guardian.email || undefined,
          })),
          },
        });
        toast.success(`Registered. Admission number ${registered.studentNo}. Login details were sent to ${form.email.trim()}.`);
        router.push('/admin/students');
      }
    } catch (error) {
      setApiError(getErrorMessage(error, studentId ? 'Student details could not be updated.' : 'Student registration failed.'));
    }
  };

  const isSubmitting = registerStudent.isPending || updateStudent.isPending || setStudentImage.isPending;

  if (studentId && (student.isPending || loadedStudentId !== studentId)) {
    return <div className="rounded-2xl border bg-white p-10 text-center text-sm text-slate-500">Loading student details…</div>;
  }
  if (studentId && (student.isError || !student.data)) {
    return <div role="alert" className="rounded-2xl border bg-white p-10 text-center text-sm text-red-600">Student details could not be loaded.</div>;
  }

  return (
    <form autoComplete="off" onSubmit={(event) => event.preventDefault()} data-form-type="other" className="min-h-full font-sans text-slate-800">
      <div className="mx-auto space-y-4">
        <StudentRegistrationHeader isEditing={Boolean(studentId)} />
        <StudentRegistrationPersonalInfo form={form} errors={errors} onChange={handleChange} />
        <StudentRegistrationAdmissionInfo form={form} errors={errors} departments={departmentOptions} loadingDepartments={departments.isPending} onChange={handleChange} isEditing={Boolean(studentId)} studentNo={student.data?.studentNo} branchId={branch.branchId} onBranchChange={branch.isSuperAdmin ? (id) => { branch.setBranchId(id); clearError('branch'); } : undefined} />
        <StudentRegistrationOriginInfo form={form} errors={errors} onChange={handleChange} />
        <StudentRegistrationHealthInfo form={form} onChange={handleChange} />
        <StudentRegistrationGuardianInfo
          guardians={form.guardians}
          errors={errors}
          onAdd={() => setForm((prev) => ({ ...prev, guardians: [...prev.guardians, { ...newGuardian(), title: 'MOTHER' }] }))}
          onRemove={(key) => setForm((prev) => ({ ...prev, guardians: prev.guardians.filter((g) => g.key !== key) }))}
          onChange={changeGuardian}
        />
        {apiError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">{apiError}</p>}
        <StudentRegistrationActions isSubmitting={isSubmitting} onCancel={() => router.push(studentId ? `/admin/students/${studentId}` : '/admin/students')} onSubmit={handleSubmit} isEditing={Boolean(studentId)} />
      </div>
    </form>
  );
}
