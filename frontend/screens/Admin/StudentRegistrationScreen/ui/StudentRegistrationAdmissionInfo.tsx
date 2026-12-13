'use client';

import { GraduationCap, Mail } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import BranchSelect from '@/shared/ui/BranchSelect';
import RegistrationSection from './RegistrationSection';
import RegistrationField from './RegistrationField';
import { inputClass } from '../utils/constants';
import type { FieldChange, FormErrors, StudentRegistrationForm } from '../utils/types';

interface DepartmentOption { value: string; label: string; code?: string }

interface Props {
  form: StudentRegistrationForm;
  errors: FormErrors;
  departments: DepartmentOption[];
  loadingDepartments: boolean;
  onChange: FieldChange;
  isEditing?: boolean;
  studentNo?: string;
  /** Superadmin only: the branch the new student joins. The field renders nothing for anyone else. */
  branchId?: string;
  onBranchChange?: (branchId: string) => void;
}

export default function StudentRegistrationAdmissionInfo({ form, errors, departments, loadingDepartments, onChange, isEditing = false, studentNo, branchId = '', onBranchChange }: Props) {
  const department = departments.find((d) => d.value === form.departmentId);
  const code = form.departmentId ? department?.code : '000';
  const preview = code ? `${new Date().getFullYear()}${code}###` : null;

  return (
    <RegistrationSection icon={<GraduationCap size={16} />} title="Admission" description="The admission number is generated for you. Leave department empty for students without one (e.g. junior classes); their number uses 000 in place of the department code.">
      <div className="space-y-4 p-5">
        {!isEditing && onBranchChange && (
          <BranchSelect value={branchId} onChange={onBranchChange} error={errors.branch} hint="The student's account, admission and records belong to this branch." />
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SearchableSelect label="Department (optional)" options={departments} value={form.departmentId} onChange={(v) => onChange('departmentId', v)} placeholder={loadingDepartments ? 'Loading...' : 'None, e.g. junior class'} searchPlaceholder="Search..." />
          <RegistrationField label="Admission number" hint={isEditing ? 'Generated admission numbers cannot be changed here.' : 'Year + department code + serial'}>
            <div className="flex h-10 items-center rounded-lg border border-dashed border-[#C9D1E3] bg-[#F8F9FA] px-3 font-mono text-[13px] text-[#5B6475]">
              {isEditing ? studentNo ?? 'Unavailable' : preview ?? 'Generated on save'}
            </div>
          </RegistrationField>
        </div>

        {department && !department.code && (
          <p role="alert" className="rounded-lg bg-amber-50 p-3 text-[12px] text-amber-800">
            {department.label} has no department code yet. Give it a 3-digit code on the Departments page before registering students in it.
          </p>
        )}

        <RegistrationField label="Student login email" required error={errors.email} hint={isEditing ? 'This is also the student’s sign-in email.' : 'The login details are sent to this address.'}>
          <div className="relative">
            <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A94A6]" />
            <input type="email" name="student-registration-email" autoComplete="off" data-lpignore="true" data-1p-ignore="true" spellCheck={false} value={form.email} onChange={(e) => onChange('email', e.target.value)} placeholder="student@example.com" className={`${inputClass(!!errors.email)} pl-9`} />
          </div>
        </RegistrationField>

        <RegistrationField label="Previous school">
          <input value={form.previousSchool} onChange={(e) => onChange('previousSchool', e.target.value)} placeholder="Optional" className={inputClass()} />
        </RegistrationField>
      </div>
    </RegistrationSection>
  );
}
