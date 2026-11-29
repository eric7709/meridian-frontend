'use client';

import { Users } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { RELATIONSHIPS } from '../utils/constants';

interface StudentRegistrationGuardianInfoProps {
  guardianName: string; guardianPhone: string; guardianEmail: string;
  guardianRelationship: string; guardianAddress: string;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

export default function StudentRegistrationGuardianInfo({
  guardianName, guardianPhone, guardianEmail, guardianRelationship, guardianAddress, onChange, errors,
}: StudentRegistrationGuardianInfoProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-[#E6E9F0] p-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4FF]">
          <Users size={16} className="text-[#2F5BEA]" />
        </div>
        <div>
          <h2 className="text-[15px] font-bold text-[#14213D]">Parent / guardian</h2>
          <p className="mt-0.5 text-[12px] text-[#8A94A6]">Primary contact for the student.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Full Name <span className="text-[#C62828]">*</span></label>
          <input type="text" value={guardianName} onChange={(e) => onChange('guardianName', e.target.value)} placeholder="e.g. Mr. Chukwuemeka Okafor" className={`h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/20 ${errors.guardianName ? 'border-[#C62828]' : 'border-[#E6E9F0] hover:border-[#C9D1E3] focus:border-[#2F5BEA]'}`} />
          {errors.guardianName && <p className="mt-1 text-[11px] text-[#C62828]">{errors.guardianName}</p>}
        </div>

        <SearchableSelect label="Relationship" options={RELATIONSHIPS} value={guardianRelationship} onChange={(v) => onChange('guardianRelationship', v)} placeholder="Select..." searchPlaceholder="Search..." required error={errors.guardianRelationship} />

        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Phone <span className="text-[#C62828]">*</span></label>
          <input type="tel" value={guardianPhone} onChange={(e) => onChange('guardianPhone', e.target.value)} placeholder="e.g. +234 801 234 5678" className={`h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/20 ${errors.guardianPhone ? 'border-[#C62828]' : 'border-[#E6E9F0] hover:border-[#C9D1E3] focus:border-[#2F5BEA]'}`} />
          {errors.guardianPhone && <p className="mt-1 text-[11px] text-[#C62828]">{errors.guardianPhone}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Email</label>
          <input type="email" value={guardianEmail} onChange={(e) => onChange('guardianEmail', e.target.value)} placeholder="Optional" className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Home Address</label>
          <textarea rows={2} value={guardianAddress} onChange={(e) => onChange('guardianAddress', e.target.value)} placeholder="Street, city, state" className="w-full resize-none rounded-lg border border-[#E6E9F0] bg-white px-3 py-2 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
        </div>
      </div>
    </div>
  );
}
