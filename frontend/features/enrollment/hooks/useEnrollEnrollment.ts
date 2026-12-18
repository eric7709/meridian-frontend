import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { EnrollmentRequest, EnrollmentResponse } from '../types';
import { enrollmentKeys } from '../utils';
import { studentKeys } from '@/features/student/utils';
import { subjectChoiceKeys } from '@/features/subjectChoice/hooks';
import { portalKeys } from '@/features/portal/utils';

export const useEnrollEnrollment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: EnrollmentRequest): Promise<EnrollmentResponse> => {
      const { data } = await axiosInstance.post<EnrollmentResponse>(apiPath('/enrollments'), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: enrollmentKeys.all });
      void queryClient.invalidateQueries({ queryKey: studentKeys.all });
      void queryClient.invalidateQueries({ queryKey: subjectChoiceKeys.all });
      void queryClient.invalidateQueries({ queryKey: portalKeys.all });
    },
  });
};
