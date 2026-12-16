'use client';

import { User } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import ImagePicker from '@/shared/ui/ImagePicker';
import RegistrationSection from './RegistrationSection';
import RegistrationField from './RegistrationField';
import { GENDERS, inputClass } from '../utils/constants';
import type { FieldChange, FormErrors, StudentRegistrationForm } from '../utils/types';

interface Props {
  form: StudentRegistrationForm;
  errors: FormErrors;
  onChange: FieldChange;
}

export default function StudentRegistrationPersonalInfo({ form, errors, onChange }: Props) {
  return (
    <RegistrationSection icon={<User size={16} />} title="Student details" description="Name, date of birth and contact.">
      <div className="space-y-4 p-5">
        <ImagePicker folder="students" label="Student photo" hint="Optional. JPG, PNG or WebP, up to 5 MB." value={form.imageUrl} onChange={(url) => onChange('imageUrl', url)} name={`${form.firstName} ${form.lastName}`} />

        {/* first, middle and last name share one row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <RegistrationField label="First name" required error={errors.firstName}>
            <input value={form.firstName} onChange={(e) => onChange('firstName', e.target.value)} placeholder="e.g. Adaeze" className={inputClass(!!errors.firstName)} />
          </RegistrationField>
          <RegistrationField label="Middle name">
            <input value={form.middleName} onChange={(e) => onChange('middleName', e.target.value)} placeholder="Optional" className={inputClass()} />
          </RegistrationField>
          <RegistrationField label="Last name" required error={errors.lastName}>
            <input value={form.lastName} onChange={(e) => onChange('lastName', e.target.value)} placeholder="e.g. Okafor" className={inputClass(!!errors.lastName)} />
          </RegistrationField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SearchableSelect label="Gender" options={GENDERS} value={form.gender} onChange={(v) => onChange('gender', v)} placeholder="Select gender..." searchPlaceholder="Search..." required error={errors.gender} />
          <RegistrationField label="Date of birth" required error={errors.dateOfBirth}>
            <input type="date" value={form.dateOfBirth} onChange={(e) => onChange('dateOfBirth', e.target.value)} className={inputClass(!!errors.dateOfBirth)} />
          </RegistrationField>
          <RegistrationField label="Student phone" error={errors.phone}>
            <input type="tel" value={form.phone} onChange={(e) => onChange('phone', e.target.value)} placeholder="Optional" className={inputClass(!!errors.phone)} />
          </RegistrationField>
        </div>
      </div>
    </RegistrationSection>
  );
}
