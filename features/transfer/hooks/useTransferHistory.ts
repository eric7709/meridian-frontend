import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath, toQueryParams } from '@/features/common/utils';
import type { PageResponse } from '@/features/common/types';
import type { TransferHistoryRow } from '../types';

export const useTransferHistory = (params: { page: number; limit: number; search?: string }, enabled = true) =>
  useQuery({
    queryKey: ['transfer', 'history', params],
    enabled,
    queryFn: async (): Promise<PageResponse<TransferHistoryRow>> => {
      // History spans every branch, whatever the top bar has selected.
      const { data } = await axiosInstance.get<PageResponse<TransferHistoryRow>>(apiPath('/transfers/history'), {
        params: toQueryParams(params),
        branchId: null,
      });
      return data;
    },
  });
