import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { BranchRecord } from '../types';
import { branchKeys } from '../utils';
import { useBranchStore } from './useBranchStore';

/** Every branch with its contact details and principal, for the Branches screen. */
export const useBranchManagement = () => {
  const branchId = useBranchStore((state) => state.selectedBranchId) || undefined;
  return useQuery({
    queryKey: branchKeys.management(branchId),
    queryFn: async (): Promise<BranchRecord[]> => {
      const { data } = await axiosInstance.get<BranchRecord[]>(apiPath('/branches/management'), {
        params: { branchId },
      });
      return data;
    },
  });
};
