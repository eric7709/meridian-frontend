import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { PrefectPost } from '../types';
import { prefectKeys } from '../utils';

/** Every prefect post, with its holder when a single branch is selected. */
export const useSearchPrefectPosts = () =>
  useQuery({
    queryKey: prefectKeys.list(),
    queryFn: async (): Promise<PrefectPost[]> => {
      const { data } = await axiosInstance.get<PrefectPost[]>(apiPath('/prefects'));
      return data ?? [];
    },
  });
