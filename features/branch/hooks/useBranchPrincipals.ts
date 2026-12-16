import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { BranchPrincipal } from '../types';
import { branchKeys } from '../utils';

/** Existing principal staff that can be attached to a branch. */
export const useBranchPrincipals = (search: string, enabled = true) =>
  useQuery({
    queryKey: branchKeys.principals(search),
    enabled,
    queryFn: async (): Promise<BranchPrincipal[]> => {
      const { data } = await axiosInstance.get<BranchPrincipal[]>(apiPath('/branches/principals'), {
        params: { search: search || undefined },
      });
      return data;
    },
  });
