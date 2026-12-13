import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { CreatePrefectPostRequest, PrefectPostResponse } from '../types';
import { prefectKeys } from '../utils';

/** Superadmin only: add a new post for every branch to fill. */
export const useCreatePrefectPost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreatePrefectPostRequest): Promise<PrefectPostResponse> => {
      const { data } = await axiosInstance.post<PrefectPostResponse>(apiPath('/prefects'), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: prefectKeys.all });
    },
  });
};

/** Superadmin only: remove a post (and who holds it) from every branch. */
export const useDeletePrefectPost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId: number): Promise<void> => {
      await axiosInstance.delete(apiPath(`/prefects/${postId}`));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: prefectKeys.all });
    },
  });
};
