'use client';

import { MapPin } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import RegistrationSection from './RegistrationSection';
import RegistrationField from './RegistrationField';
import { NIGERIAN_STATES, RELIGIONS, inputClass } from '../utils/constants';
import type { FieldChange, StudentRegistrationForm } from '../utils/types';

interface Props {
  form: StudentRegistrationForm;
  onChange: FieldChange;
}

export default function StudentRegistrationOriginInfo({ form, onChange }: Props) {
  return (
    <RegistrationSection icon={<MapPin size={16} />} title="Origin and residence" description="Nationality, state of origin, religion and home address.">
      <div className="space-y-4 p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <RegistrationField label="Nationality">
            <input value={form.nationality} onChange={(e) => onChange('nationality', e.target.value)} className={inputClass()} />
          </RegistrationField>
          <SearchableSelect label="State of origin" options={NIGERIAN_STATES} value={form.stateOfOrigin} onChange={(v) => onChange('stateOfOrigin', v)} placeholder="Select state..." searchPlaceholder="Search states..." />
          <RegistrationField label="Local government area">
            <input value={form.lgaOfOrigin} onChange={(e) => onChange('lgaOfOrigin', e.target.value)} placeholder="e.g. Ikeja" className={inputClass()} />
          </RegistrationField>
          <SearchableSelect label="Religion" options={RELIGIONS} value={form.religion} onChange={(v) => onChange('religion', v)} placeholder="Select religion..." searchPlaceholder="Search..." />
        </div>
        <RegistrationField label="Home address">
          <textarea value={form.homeAddress} onChange={(e) => onChange('homeAddress', e.target.value)} rows={2} placeholder="House number, street, town" className={`${inputClass()} h-auto py-2`} />
        </RegistrationField>
      </div>
    </RegistrationSection>
  );
}
