import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { PrefectPostResponse } from '../types';
import { prefectKeys, sortAdminPosts } from '../utils';

/** Every prefect post the superadmin has created, with its holder in the selected branch. */
export const usePrefectPosts = () =>
  useQuery({
    queryKey: prefectKeys.list(),
    queryFn: async (): Promise<PrefectPostResponse[]> => {
      const { data } = await axiosInstance.get<PrefectPostResponse[]>(apiPath('/prefects'));
      return sortAdminPosts(data ?? []);
    },
  });
