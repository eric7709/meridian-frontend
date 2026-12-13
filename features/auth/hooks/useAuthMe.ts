import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { authKeys } from '../utils';
import { toAuthUser } from '../utils/mapUser';
import { useAuthStore } from './useAuthStore';

export const useAuthMe = (storesHydrated = true) => {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const hasToken = mounted && Boolean(localStorage.getItem('token'));

  const query = useQuery({
    queryKey: authKeys.me,
    queryFn: async () => {
      const { data } = await axiosInstance.get(apiPath('/auth/me'));
      return toAuthUser(data);
    },
    // Reconcile the persisted snapshot with the authenticated backend session once per app load.
    enabled: storesHydrated && hasToken,
    retry: (failureCount, error) =>
      failureCount < 3 && !(isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)),
    retryDelay: (attempt) => Math.min(800 * 2 ** attempt, 4000),
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (query.data) setUser(query.data);
  }, [query.data, setUser]);

  return {
    user,
    hasToken,
    isHydrating: !mounted || !storesHydrated || (hasToken && !user && query.isPending),
    authError: query.error,
    isAuthError: query.isError,
    retryAuth: query.refetch,
  };
};
