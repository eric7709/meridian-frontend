import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { BranchRecord, BranchRequest } from '../types';
import { branchKeys } from '../utils';

export const useCreateBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: BranchRequest): Promise<BranchRecord> => {
      const { data } = await axiosInstance.post<BranchRecord>(apiPath('/branches'), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: branchKeys.all });
      void queryClient.invalidateQueries({ queryKey: branchKeys.switcher });
    },
  });
};
