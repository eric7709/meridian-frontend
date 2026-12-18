export type GuardianTitleValue = 'FATHER' | 'MOTHER' | 'GUARDIAN';

export interface GuardianForm {
  /** Local key only, so React can track rows while they are added and removed. */
  key: string;
  title: GuardianTitleValue;
  fullName: string;
  phone: string;
  email: string;
  occupation?: string;
  address?: string;
}

export interface StudentRegistrationForm {
  email: string;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: 'male' | 'female' | '';
  dateOfBirth: string;
  phone: string;
  departmentId: string;
  nationality: string;
  stateOfOrigin: string;
  lgaOfOrigin: string;
  religion: string;
  homeAddress: string;
  hometown: string;
  placeOfBirth: string;
  residentialState: string;
  residentialLga: string;
  residentialCity: string;
  bloodGroup: string;
  genotype: string;
  medicalNotes: string;
  previousSchool: string;
  /** Link of the uploaded photo; empty when none. */
  imageUrl: string;
  guardians: GuardianForm[];
}

export type FormErrors = Record<string, string>;
export type FieldChange = (field: keyof Omit<StudentRegistrationForm, 'guardians'>, value: string) => void;
