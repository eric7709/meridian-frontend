import { keepPreviousData, useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath, toQueryParams } from '@/features/common/utils';
import type { PrefectCandidatePage, PrefectCandidateParams } from '../types';
import { prefectKeys } from '../utils';

/** The students who can take a post: active students in the post's section, a page at a time. */
export const usePrefectCandidates = (postId: number | undefined, params: PrefectCandidateParams) =>
  useQuery({
    queryKey: prefectKeys.candidates(postId, params),
    enabled: postId !== undefined,
    placeholderData: keepPreviousData,
    queryFn: async (): Promise<PrefectCandidatePage> => {
      const { data } = await axiosInstance.get<PrefectCandidatePage>(apiPath(`/prefects/${postId}/students`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
