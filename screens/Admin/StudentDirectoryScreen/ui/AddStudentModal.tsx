'use client';

import { useState } from 'react';
import {
  X,
  Save,
  User,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  Shield,
  MapPin,
} from 'lucide-react';
import SearchableSelect from '@/shared/ui/SearchableSelect';

// ───────────────────────────────────────────────────────────
// Dummy data — replace with API calls
// ───────────────────────────────────────────────────────────
const CLASSES = [
  { value: 'c1', label: 'SS1 A' },
  { value: 'c2', label: 'SS1 B' },
  { value: 'c3', label: 'SS2 A' },
  { value: 'c4', label: 'SS2 B' },
  { value: 'c5', label: 'SS3 A' },
  { value: 'c6', label: 'SS3 B' },
];

const GENDERS = [
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
];

interface AddStudentModalProps {
  onClose: () => void;
}

export default function AddStudentModal({
  onClose,
}: AddStudentModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [classId, setClassId] = useState('');
  const [address, setAddress] = useState('');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!dob) newErrors.dob = 'Date of birth is required';
    if (!gender) newErrors.gender = 'Gender is required';
    if (!classId) newErrors.classId = 'Class is required';
    if (!guardianName.trim()) newErrors.guardianName = 'Guardian name is required';
    if (!guardianPhone.trim()) newErrors.guardianPhone = 'Guardian phone is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
      firstName,
      lastName,
      email,
      phone,
      dob,
      gender,
      classId: Number(classId.replace('c', '')),
      address,
      guardian: { name: guardianName, phone: guardianPhone },
    };

    console.log('Creating student:', payload);
    alert('Student created! (backend integration pending)');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#14213D]/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* ✅ Fixed width 450px, scrollable body */}
      <div className="relative flex max-h-[85vh] w-full max-w-[450px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between rounded-t-2xl border-b border-[#E6E9F0] bg-[#F8F9FA] p-5">
          <div>
            <h3 className="text-[16px] font-bold text-[#14213D]">
              Add New Student
            </h3>
            <p className="text-[12px] text-[#8A94A6]">
              Fill in the student's details to enroll them in the school.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#8A94A6] transition-colors hover:bg-[#E6E9F0] hover:text-[#14213D]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body (scrollable) */}
        <form
          onSubmit={handleSave}
          className="flex-1 space-y-5 overflow-y-auto p-6"
        >
          {/* Section 1: Personal Info */}
          <div>
            <h4 className="mb-3 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <User size={12} />
              Personal Information
            </h4>

            {/* ✅ Stacks on narrow modal, 2 cols only on wider screens */}
            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">
                  First Name <span className="text-[#C62828]">*</span>
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Chioma"
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
                {errors.firstName && (
                  <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">
                  Last Name <span className="text-[#C62828]">*</span>
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Okafor"
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
                {errors.lastName && (
                  <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
                  <Calendar size={12} className="text-[#2F5BEA]" />
                  Date of Birth <span className="text-[#C62828]">*</span>
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
                {errors.dob && (
                  <p className="mt-1 text-xs text-red-500">{errors.dob}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">
                  Gender <span className="text-[#C62828]">*</span>
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="h-10 w-full cursor-pointer rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] text-[#14213D] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                >
                  <option value="">Select gender...</option>
                  {GENDERS.map((g) => (
                    <option key={g.value} value={g.value}>
                      {g.label}
                    </option>
                  ))}
                </select>
                {errors.gender && (
                  <p className="mt-1 text-xs text-red-500">{errors.gender}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Contact */}
          <div>
            <h4 className="mb-3 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <Mail size={12} />
              Contact Information
            </h4>

            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">
                  Email <span className="text-[#C62828]">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@school.edu.ng"
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
                  <Phone size={12} className="text-[#2F5BEA]" />
                  Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 812 345 6789"
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
                  <MapPin size={12} className="text-[#2F5BEA]" />
                  Home Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="123 Education Way, Lagos"
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Enrollment */}
          <div>
            <h4 className="mb-3 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <GraduationCap size={12} />
              Enrollment
            </h4>

            <SearchableSelect
              label="Class"
              icon={<GraduationCap size={12} className="text-[#2F5BEA]" />}
              options={CLASSES}
              value={classId}
              onChange={setClassId}
              placeholder="Select a class..."
              searchPlaceholder="Search class..."
              required
              error={errors.classId}
            />
          </div>

          {/* Section 4: Guardian */}
          <div>
            <h4 className="mb-3 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <Shield size={12} />
              Guardian Information
            </h4>

            <div className="grid grid-cols-1 gap-3">
              <div>
                <label className="mb-1.5 block text-[12px] font-bold text-[#14213D]">
                  Guardian Name <span className="text-[#C62828]">*</span>
                </label>
                <input
                  type="text"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  placeholder="Mrs. Ngozi Okafor"
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
                {errors.guardianName && (
                  <p className="mt-1 text-xs text-red-500">{errors.guardianName}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#14213D]">
                  <Phone size={12} className="text-[#2F5BEA]" />
                  Guardian Phone <span className="text-[#C62828]">*</span>
                </label>
                <input
                  type="tel"
                  value={guardianPhone}
                  onChange={(e) => setGuardianPhone(e.target.value)}
                  placeholder="+234 803 987 6543"
                  className="h-10 w-full rounded-lg border border-[#E6E9F0] px-3 text-[13px] outline-none focus:border-[#2F5BEA] focus:ring-2 focus:ring-[#2F5BEA]/20"
                />
                {errors.guardianPhone && (
                  <p className="mt-1 text-xs text-red-500">{errors.guardianPhone}</p>
                )}
              </div>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex shrink-0 items-center justify-end gap-2 rounded-b-2xl border-t border-[#E6E9F0] bg-[#F8F9FA] p-4">
          <button
            onClick={onClose}
            type="button"
            className="rounded-lg border border-[#E6E9F0] bg-white px-4 py-2 text-[12px] font-semibold text-[#5B6475] shadow-sm hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-[#2F5BEA] px-4 py-2 text-[12px] font-bold text-white shadow-sm hover:bg-[#2348c5]"
          >
            <Save size={14} />
            Create Student
          </button>
        </div>
      </div>
    </div>
  );
}