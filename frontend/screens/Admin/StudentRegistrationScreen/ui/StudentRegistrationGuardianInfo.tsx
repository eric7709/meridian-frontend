'use client';

import { Plus, Users } from 'lucide-react';
import RegistrationSection from './RegistrationSection';
import GuardianRow from './GuardianRow';
import type { FormErrors, GuardianForm } from '../utils/types';

interface Props {
  guardians: GuardianForm[];
  errors: FormErrors;
  onAdd: () => void;
  onRemove: (key: string) => void;
  onChange: (key: string, field: keyof GuardianForm, value: string) => void;
}

export default function StudentRegistrationGuardianInfo({ guardians, errors, onAdd, onRemove, onChange }: Props) {
  const addButton = (
    <button type="button" onClick={onAdd} className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#2F5BEA] shadow-sm transition hover:bg-[#F0F4FF]">
      <Plus size={14} /> Add parent / guardian
    </button>
  );
  return (
    <RegistrationSection icon={<Users size={16} />} title="Parents / guardians" description="Add the father, mother and/or a guardian. At least one is required." action={addButton}>
      <div className="space-y-3 p-5">
        {errors.guardians && <p className="text-[11px] text-[#C62828]">{errors.guardians}</p>}
        {guardians.map((guardian, index) => (
          <GuardianRow key={guardian.key} index={index} guardian={guardian} errors={errors} canRemove={guardians.length > 1} onChange={onChange} onRemove={onRemove} />
        ))}
      </div>
    </RegistrationSection>
  );
}
