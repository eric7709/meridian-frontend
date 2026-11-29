export interface StudentRegistrationForm {
  firstName: string;
  lastName: string;
  middleName: string;
  gender: 'male' | 'female' | '';
  dateOfBirth: string;
  admissionNo: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  guardianRelationship: string;
  guardianAddress: string;
}
