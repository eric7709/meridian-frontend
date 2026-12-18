import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { BranchRecord, BranchRequest } from '../types';
import { branchKeys } from '../utils';

export const useUpdateBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: { id: number; payload: BranchRequest }): Promise<BranchRecord> => {
      const { data } = await axiosInstance.put<BranchRecord>(apiPath(`/branches/${vars.id}`), vars.payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: branchKeys.all });
      void queryClient.invalidateQueries({ queryKey: branchKeys.switcher });
    },
  });
};
