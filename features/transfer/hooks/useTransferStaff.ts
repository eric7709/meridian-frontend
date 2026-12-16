import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { StaffTransferRequest, TransferResult } from '../types';

export const useTransferStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: StaffTransferRequest): Promise<TransferResult> => {
      // Both branches are involved, so this request is never scoped to the top-bar branch.
      const { data } = await axiosInstance.post<TransferResult>(apiPath('/transfers/staff'), payload, {
        branchId: null,
      });
      return data;
    },
    // Classes, teaching assignments, timetables and dashboards all change with a move.
    onSuccess: () => void queryClient.invalidateQueries(),
  });
};
