'use client';

import { HeartPulse } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import RegistrationSection from './RegistrationSection';
import RegistrationField from './RegistrationField';
import { BLOOD_GROUPS, GENOTYPES, inputClass } from '../utils/constants';
import type { FieldChange, StudentRegistrationForm } from '../utils/types';

interface Props {
  form: StudentRegistrationForm;
  onChange: FieldChange;
}

export default function StudentRegistrationHealthInfo({ form, onChange }: Props) {
  return (
    <RegistrationSection icon={<HeartPulse size={16} />} title="Health" description="Optional, but useful to the school clinic in an emergency.">
      <div className="space-y-4 p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SearchableSelect label="Blood group" options={BLOOD_GROUPS} value={form.bloodGroup} onChange={(v) => onChange('bloodGroup', v)} placeholder="Select..." searchPlaceholder="Search..." />
          <SearchableSelect label="Genotype" options={GENOTYPES} value={form.genotype} onChange={(v) => onChange('genotype', v)} placeholder="Select..." searchPlaceholder="Search..." />
        </div>
        <RegistrationField label="Allergies or medical conditions">
          <textarea value={form.medicalNotes} onChange={(e) => onChange('medicalNotes', e.target.value)} rows={2} placeholder="Anything the school should know" className={`${inputClass()} h-auto py-2`} />
        </RegistrationField>
      </div>
    </RegistrationSection>
  );
}
