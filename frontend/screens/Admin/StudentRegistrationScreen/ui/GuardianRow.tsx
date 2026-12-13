'use client';

import { Trash2 } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import RegistrationField from './RegistrationField';
import { GUARDIAN_TITLES, inputClass } from '../utils/constants';
import type { GuardianForm } from '../utils/types';

interface Props {
  index: number;
  guardian: GuardianForm;
  errors: Record<string, string>;
  canRemove: boolean;
  onChange: (key: string, field: keyof GuardianForm, value: string) => void;
  onRemove: (key: string) => void;
}

export default function GuardianRow({ index, guardian, errors, canRemove, onChange, onRemove }: Props) {
  const err = (field: string) => errors[`guardian.${index}.${field}`];
  return (
    <div className="rounded-lg border border-[#E6E9F0] bg-[#FCFCFD] p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[12px] font-bold text-[#14213D]">Parent / guardian {index + 1}</p>
        {canRemove && (
          <button type="button" onClick={() => onRemove(guardian.key)} aria-label={`Remove parent or guardian ${index + 1}`} className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-[#C62828] transition hover:bg-red-50">
            <Trash2 size={12} /> Remove
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SearchableSelect label="Title" options={GUARDIAN_TITLES} value={guardian.title} onChange={(v) => onChange(guardian.key, 'title', v)} placeholder="Select title..." searchPlaceholder="Search..." required error={err('title')} />
        <RegistrationField label="Full name" required error={err('fullName')}>
          <input value={guardian.fullName} onChange={(e) => onChange(guardian.key, 'fullName', e.target.value)} placeholder="Full name" className={inputClass(!!err('fullName'))} />
        </RegistrationField>
        <RegistrationField label="Phone number" required error={err('phone')}>
          <input type="tel" value={guardian.phone} onChange={(e) => onChange(guardian.key, 'phone', e.target.value)} placeholder="+234…" className={inputClass(!!err('phone'))} />
        </RegistrationField>
      </div>
    </div>
  );
}
