import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { LoginRequest, LoginResponse } from '../types';
import { authKeys } from '../utils';
import { toAuthUser } from '../utils/mapUser';
import type { AuthUser } from '@/features/user';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';

export const useAuthLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LoginRequest): Promise<AuthUser> => {
      const { data } = await axiosInstance.post<LoginResponse>(
        apiPath('/auth/login'),
        payload,
      );

      if (!data.user || !data.accessToken || !data.refreshToken) {
        throw new Error('The server did not return a complete login session. Please try again.');
      }

      const user = toAuthUser(data.user);

      // Save the complete token pair before navigating to a protected route.
      localStorage.setItem('token', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      // A previous account's branch selection must not leak into this session.
      useBranchStore.getState().clearSelectedBranch();

      return user;
    },
    onSuccess: (user) => {
      queryClient.setQueryData(authKeys.me, user);
      void queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
};
