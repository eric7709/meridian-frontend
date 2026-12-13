import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { MyPrefectPost } from '../types';
import { prefectKeys, sortPosts } from '../utils';

/**
 * The prefect posts held by the signed-in student, head posts first.
 * Pass `enabled: false` for roles that cannot hold a post, so no request is made.
 */
export const useMyPrefectPosts = (enabled = true) =>
  useQuery({
    queryKey: prefectKeys.me(),
    enabled,
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<MyPrefectPost[]> => {
      const { data } = await axiosInstance.get<MyPrefectPost[]>(apiPath('/prefects/me'));
      return sortPosts(data ?? []);
    },
  });
