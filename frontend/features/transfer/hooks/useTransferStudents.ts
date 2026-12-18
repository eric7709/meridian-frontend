import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { StudentTransferRequest, TransferResult } from '../types';

export const useTransferStudents = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: StudentTransferRequest): Promise<TransferResult> => {
      // Both branches are involved, so this request is never scoped to the top-bar branch.
      const { data } = await axiosInstance.post<TransferResult>(apiPath('/transfers/students'), payload, {
        branchId: null,
      });
      return data;
    },
    // Classes, enrollments, prefects and dashboards all change with a move.
    onSuccess: () => void queryClient.invalidateQueries(),
  });
};
