export const GENDERS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
];

export const GUARDIAN_TITLES = [
  { value: 'FATHER', label: 'Father' },
  { value: 'MOTHER', label: 'Mother' },
  { value: 'GUARDIAN', label: 'Guardian' },
];

export const RELIGIONS = ['Christianity', 'Islam', 'Traditional', 'Other'].map((r) => ({ value: r, label: r }));

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((v) => ({ value: v, label: v }));

export const GENOTYPES = ['AA', 'AS', 'SS', 'AC', 'SC'].map((v) => ({ value: v, label: v }));

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta',
  'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau',
  'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
].map((s) => ({ value: s, label: s }));

export const inputClass = (hasError?: boolean) =>
  `h-10 w-full rounded-lg border bg-white px-3 text-[13px] text-[#14213D] outline-none transition placeholder:text-[#8A94A6] focus:ring-2 focus:ring-[#2F5BEA]/20 ${
    hasError ? 'border-[#C62828]' : 'border-[#E6E9F0] hover:border-[#C9D1E3] focus:border-[#2F5BEA]'
  }`;
