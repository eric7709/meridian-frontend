import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { PromoteRequest } from '../types';
import { enrollmentKeys } from '../utils';
import { studentKeys } from '@/features/student/utils';
import { subjectChoiceKeys } from '@/features/subjectChoice/hooks';
import { portalKeys } from '@/features/portal/utils';

export const useEnrollmentPromote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: PromoteRequest): Promise<number[]> => {
      const { data } = await axiosInstance.post<number[]>(apiPath('/enrollments/promote'), payload);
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
