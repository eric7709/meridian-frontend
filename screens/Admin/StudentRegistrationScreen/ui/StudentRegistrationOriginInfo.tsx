'use client';

import { MapPin } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import RegistrationSection from './RegistrationSection';
import RegistrationField from './RegistrationField';
import { NIGERIAN_STATES, RELIGIONS, inputClass } from '../utils/constants';
import type { FieldChange, FormErrors, StudentRegistrationForm } from '../utils/types';

interface Props {
  form: StudentRegistrationForm;
  errors: FormErrors;
  onChange: FieldChange;
}

const SubHeading = ({ children }: { children: string }) => (
  <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#2F5BEA]">{children}</h3>
);

/** Every field here is mandatory: where the student comes from, and where they live now. */
export default function StudentRegistrationOriginInfo({ form, errors, onChange }: Props) {
  return (
    <RegistrationSection icon={<MapPin size={16} />} title="Origin and residence" description="Where the student comes from and where they currently live. All fields are required.">
      <div className="space-y-6 p-5">
        <div className="space-y-4">
          <SubHeading>Origin details</SubHeading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <RegistrationField label="Nationality" required error={errors.nationality}>
              <input value={form.nationality} onChange={(e) => onChange('nationality', e.target.value)} placeholder="e.g. Nigerian" className={inputClass(!!errors.nationality)} />
            </RegistrationField>
            <SearchableSelect label="State of origin" options={NIGERIAN_STATES} value={form.stateOfOrigin} onChange={(v) => onChange('stateOfOrigin', v)} placeholder="Select state..." searchPlaceholder="Search states..." required error={errors.stateOfOrigin} />
            <RegistrationField label="Local government area (LGA)" required error={errors.lgaOfOrigin}>
              <input value={form.lgaOfOrigin} onChange={(e) => onChange('lgaOfOrigin', e.target.value)} placeholder="e.g. Ikeja" className={inputClass(!!errors.lgaOfOrigin)} />
            </RegistrationField>
            <RegistrationField label="Hometown (town / village)" required error={errors.hometown}>
              <input value={form.hometown} onChange={(e) => onChange('hometown', e.target.value)} placeholder="e.g. Nnewi" className={inputClass(!!errors.hometown)} />
            </RegistrationField>
            <RegistrationField label="Place of birth" required error={errors.placeOfBirth}>
              <input value={form.placeOfBirth} onChange={(e) => onChange('placeOfBirth', e.target.value)} placeholder="e.g. Lagos" className={inputClass(!!errors.placeOfBirth)} />
            </RegistrationField>
            <SearchableSelect label="Religion" options={RELIGIONS} value={form.religion} onChange={(v) => onChange('religion', v)} placeholder="Select religion..." searchPlaceholder="Search..." required error={errors.religion} />
          </div>
        </div>

        <div className="space-y-4">
          <SubHeading>Residential details</SubHeading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SearchableSelect label="State of residence" options={NIGERIAN_STATES} value={form.residentialState} onChange={(v) => onChange('residentialState', v)} placeholder="Select state..." searchPlaceholder="Search states..." required error={errors.residentialState} />
            <RegistrationField label="LGA of residence" required error={errors.residentialLga}>
              <input value={form.residentialLga} onChange={(e) => onChange('residentialLga', e.target.value)} placeholder="e.g. Ikeja" className={inputClass(!!errors.residentialLga)} />
            </RegistrationField>
            <RegistrationField label="City / town of residence" required error={errors.residentialCity}>
              <input value={form.residentialCity} onChange={(e) => onChange('residentialCity', e.target.value)} placeholder="e.g. Ikeja" className={inputClass(!!errors.residentialCity)} />
            </RegistrationField>
          </div>
          <RegistrationField label="Home address" required error={errors.homeAddress}>
            <textarea value={form.homeAddress} onChange={(e) => onChange('homeAddress', e.target.value)} rows={2} placeholder="House number, street, area" className={`${inputClass(!!errors.homeAddress)} h-auto py-2`} />
          </RegistrationField>
        </div>
      </div>
    </RegistrationSection>
  );
}
