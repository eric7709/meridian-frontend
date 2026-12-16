import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { Gender, Guardian, StudentResponse } from '../types';
import { studentKeys } from '../utils';
import { userKeys } from '@/features/user/utils';

/** No admission number and no password: the server generates the number and emails the password. */
export interface StudentRegistrationRequest {
  email: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  gender: Gender;
  dob: string;
  phone?: string;
  /** Required: it decides the admission number (use the Junior department for junior classes). */
  departmentId: number;
  admissionYear?: number;
  /** Origin and residence details are mandatory for every new student. */
  nationality: string;
  stateOfOrigin: string;
  lgaOfOrigin: string;
  hometown: string;
  placeOfBirth: string;
  religion: string;
  homeAddress: string;
  residentialCity: string;
  residentialLga: string;
  residentialState: string;
  /** Link of a photo already uploaded to Cloudinary through /api/upload. */
  imageUrl?: string;
  bloodGroup?: string;
  genotype?: string;
  medicalNotes?: string;
  previousSchool?: string;
  guardians: Required<Pick<Guardian, 'title' | 'fullName' | 'phone'>>[] & Guardian[];
}

export const useRegisterStudent = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async ({ payload, branchId }: { payload: StudentRegistrationRequest; branchId?: string | number | null }): Promise<StudentResponse> => {
      const { data } = await axiosInstance.post<StudentResponse>(apiPath('/students/register'), payload, { branchId });
      return data;
    },
    onSuccess: () => {
      void client.invalidateQueries({ queryKey: studentKeys.all });
      void client.invalidateQueries({ queryKey: userKeys.all });
    },
  });
};
