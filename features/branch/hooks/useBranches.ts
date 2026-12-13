import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { Branch } from '../types';
import { branchKeys } from '../utils';

/** Every branch. Shares its cache entry with the top-bar branch switcher. */
export const useBranches = (enabled = true) =>
  useQuery({
    queryKey: branchKeys.all,
    enabled,
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<Branch[]> => {
      const { data } = await axiosInstance.get<Branch[]>(apiPath('/branches'));
      return data;
    },
  });
