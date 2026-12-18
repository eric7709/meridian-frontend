import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { PrefectPostResponse } from '../types';
import { prefectKeys } from '../utils';

/** Gives a post to a student, or empties it when `studentId` is null. */
export const useAssignPrefect = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, studentId }: { postId: number; studentId: number | null }): Promise<PrefectPostResponse> => {
      const { data } = await axiosInstance.put<PrefectPostResponse>(apiPath(`/prefects/${postId}`), { studentId });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: prefectKeys.all });
    },
  });
};
