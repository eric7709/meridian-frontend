import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import { authKeys } from '../utils';
import { toAuthUser } from '../utils/mapUser';
import { useAuthStore } from './useAuthStore';

export const useAuthMe = () => {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const clearUser = useAuthStore((s) => s.clearUser);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const hasToken = mounted && !!localStorage.getItem('token');

  const query = useQuery({
    queryKey: authKeys.me,
    queryFn: async () => {
      const { data } = await axiosInstance.get(apiPath('/auth/me'));
      return toAuthUser(data);
    },
    enabled: hasToken && !user,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (query.data) setUser(query.data);
  }, [query.data, setUser]);

  useEffect(() => {
    if (query.isError) {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      clearUser();
    }
  }, [query.isError, clearUser]);

  return {
    user,
    hasToken,
    isHydrating: !mounted || (hasToken && !user && !query.isError),
  };
};