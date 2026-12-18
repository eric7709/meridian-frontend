import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { branchKeys } from '../utils';
import { useBranchStore } from './useBranchStore';

/**
 * Deletes an empty branch. The server refuses a branch that still owns people or records and says
 * what is left, so callers should show the error message. If the deleted branch was the one picked
 * in the top bar, the selection is cleared and everything refetches for "All branches".
 */
export const useDeleteBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<unknown> => {
      const { data } = await axiosInstance.delete<unknown>(apiPath(`/branches/${id}`));
      return data;
    },
    onSuccess: async (_data, id) => {
      const store = useBranchStore.getState();
      const wasSelected = store.selectedBranchId === String(id);
      if (wasSelected) store.clearSelectedBranch();

      await Promise.all([
        queryClient.invalidateQueries({ queryKey: branchKeys.all }),
        queryClient.invalidateQueries({ queryKey: branchKeys.switcher }),
      ]);
      if (wasSelected) await queryClient.invalidateQueries();
    },
  });
};
