import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { prefectKeys } from '../utils';

export const useDeletePrefectPost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number): Promise<void> => {
      await axiosInstance.delete(apiPath(`/prefects/${id}`));
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: prefectKeys.all });
    },
  });
};
