import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { PrefectPost, PrefectPostRequest } from '../types';
import { prefectKeys } from '../utils';

export const useCreatePrefectPost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: PrefectPostRequest): Promise<PrefectPost> => {
      const { data } = await axiosInstance.post<PrefectPost>(apiPath('/prefects'), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: prefectKeys.all });
    },
  });
};
