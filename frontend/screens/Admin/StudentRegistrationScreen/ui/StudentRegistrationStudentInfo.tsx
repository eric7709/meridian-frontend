'use client';

import { User } from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';
import { GENDERS } from '../utils/constants';

interface StudentRegistrationStudentInfoProps {
  email: string; password: string;
  firstName: string; lastName: string; middleName: string;
  gender: string; dateOfBirth: string; admissionNo: string;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

export default function StudentRegistrationStudentInfo({
  email, password, firstName, lastName, middleName, gender, dateOfBirth, admissionNo, onChange, errors,
}: StudentRegistrationStudentInfoProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-[#E6E9F0] p-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F0F4FF]">
          <User size={16} className="text-[#2F5BEA]" />
        </div>
        <div>
          <h2 className="text-[15px] font-bold text-[#14213D]">Student details</h2>
          <p className="mt-0.5 text-[12px] text-[#8A94A6]">Personal information and admission number.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Student login email *</label>
          <input
            type="email"
            name="student-registration-email"
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
            spellCheck={false}
            value={email}
            onChange={(e) => onChange('email', e.target.value)}
            required
            placeholder="student@example.com"
            className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA]" />
          {errors.email && <p className="mt-1 text-[11px] text-[#C62828]">{errors.email}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Initial password *</label>
          <input
            type="password"
            name="new-student-initial-password"
            autoComplete="new-password"
            data-lpignore="true"
            data-1p-ignore="true"
            value={password}
            onChange={(e) => onChange('password', e.target.value)}
            required
            minLength={8}
            placeholder="At least 8 characters"
            className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA]" />
          {errors.password && <p className="mt-1 text-[11px] text-[#C62828]">{errors.password}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">First Name <span className="text-[#C62828]">*</span></label>
          <input type="text" value={firstName} onChange={(e) => onChange('firstName', e.target.value)} placeholder="e.g. Adaeze" className={`h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/20 ${errors.firstName ? 'border-[#C62828]' : 'border-[#E6E9F0] hover:border-[#C9D1E3] focus:border-[#2F5BEA]'}`} />
          {errors.firstName && <p className="mt-1 text-[11px] text-[#C62828]">{errors.firstName}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Middle Name</label>
          <input type="text" value={middleName} onChange={(e) => onChange('middleName', e.target.value)} placeholder="Optional" className="h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] hover:border-[#C9D1E3] focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20" />
        </div>

        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Last Name <span className="text-[#C62828]">*</span></label>
          <input type="text" value={lastName} onChange={(e) => onChange('lastName', e.target.value)} placeholder="e.g. Okafor" className={`h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/20 ${errors.lastName ? 'border-[#C62828]' : 'border-[#E6E9F0] hover:border-[#C9D1E3] focus:border-[#2F5BEA]'}`} />
          {errors.lastName && <p className="mt-1 text-[11px] text-[#C62828]">{errors.lastName}</p>}
        </div>



        <div>
          <SearchableSelect label="Gender" options={GENDERS} value={gender} onChange={(v) => onChange('gender', v)} placeholder="Select gender..." searchPlaceholder="Search..." required error={errors.gender} />
        </div>

        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Date of Birth <span className="text-[#C62828]">*</span></label>
          <input type="date" value={dateOfBirth} onChange={(e) => onChange('dateOfBirth', e.target.value)} className={`h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-[#14213D] outline-none transition focus:ring-2 focus:ring-[#2F5BEA]/20 ${errors.dateOfBirth ? 'border-[#C62828]' : 'border-[#E6E9F0] hover:border-[#C9D1E3] focus:border-[#2F5BEA]'}`} />
          {errors.dateOfBirth && <p className="mt-1 text-[11px] text-[#C62828]">{errors.dateOfBirth}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">Admission No. <span className="text-[#C62828]">*</span></label>
          <input type="text" value={admissionNo} onChange={(e) => onChange('admissionNo', e.target.value)} placeholder="e.g. MER/2026/001" className={`h-10 w-full rounded-lg border bg-white px-3 font-mono text-[13px] text-[#14213D] outline-none transition placeholder:font-sans placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/20 ${errors.admissionNo ? 'border-[#C62828]' : 'border-[#E6E9F0] hover:border-[#C9D1E3] focus:border-[#2F5BEA]'}`} />
          {errors.admissionNo && <p className="mt-1 text-[11px] text-[#C62828]">{errors.admissionNo}</p>}
        </div>
      </div>
    </div>
  );
}
