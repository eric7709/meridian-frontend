'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import StudentRegistrationHeader from './StudentRegistrationHeader';
import StudentRegistrationStudentInfo from './StudentRegistrationStudentInfo';
import StudentRegistrationGuardianInfo from './StudentRegistrationGuardianInfo';
import StudentRegistrationActions from './StudentRegistrationActions';
import type { StudentRegistrationForm } from '../utils/types';

const INITIAL: StudentRegistrationForm = {
  firstName: '', lastName: '', middleName: '', gender: '', dateOfBirth: '', admissionNo: '',
  guardianName: '', guardianPhone: '', guardianEmail: '', guardianRelationship: '', guardianAddress: '',
};

export default function StudentRegistrationScreen() {
  const router = useRouter();
  const [form, setForm] = useState<StudentRegistrationForm>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.gender) next.gender = 'Select a gender.';
    if (!form.dateOfBirth) next.dateOfBirth = 'Date of birth is required.';
    if (!form.admissionNo.trim()) next.admissionNo = 'Admission number is required.';
    if (!form.guardianName.trim()) next.guardianName = 'Guardian name is required.';
    if (!form.guardianPhone.trim()) next.guardianPhone = 'Guardian phone is required.';
    if (!form.guardianRelationship) next.guardianRelationship = 'Select a relationship.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || isSubmitting) return;
    setIsSubmitting(true);
    try {
      console.log('Registering student:', form);
      await new Promise((r) => setTimeout(r, 800));
      router.push('/admin/students');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="mx-auto max-w-3xl space-y-4">
        <StudentRegistrationHeader />
        <StudentRegistrationStudentInfo
          firstName={form.firstName} lastName={form.lastName} middleName={form.middleName}
          gender={form.gender} dateOfBirth={form.dateOfBirth} admissionNo={form.admissionNo}
          onChange={handleChange} errors={errors}
        />
        <StudentRegistrationGuardianInfo
          guardianName={form.guardianName} guardianPhone={form.guardianPhone} guardianEmail={form.guardianEmail}
          guardianRelationship={form.guardianRelationship} guardianAddress={form.guardianAddress}
          onChange={handleChange} errors={errors}
        />
        <StudentRegistrationActions isSubmitting={isSubmitting} onCancel={() => router.push('/admin/students')} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
