// features/auth/hooks/useAuthLogin.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { LoginRequest, LoginResponse } from "../types";
import { authKeys } from "../utils";
import { toAuthUser } from "../utils/mapUser";
import { AuthUser } from "@/features/user";

export const useAuthLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LoginRequest): Promise<AuthUser> => {
      const { data } = await axiosInstance.post<LoginResponse>(
        apiPath('/auth/login'),
        payload,
      );

      if (!data.user) {
        throw new Error('Login succeeded but backend returned no user');
      }

      // Store tokens
      if (data.accessToken) {
        localStorage.setItem('token', data.accessToken);
      }
      if (data.refreshToken) {
        localStorage.setItem('refreshToken', data.refreshToken);
      }
      // ✅ Return a validated AuthUser, not the raw LoginResponse
      return toAuthUser(data.user);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
};