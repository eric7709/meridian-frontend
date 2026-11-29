import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ForgotPasswordRequest, ForgotPasswordResponse } from "../types";
import { authKeys } from "../utils";

export const useAuthForgotPassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ForgotPasswordRequest): Promise<ForgotPasswordResponse> => {
      const { data } = await axiosInstance.post<ForgotPasswordResponse>(
        apiPath(`/auth/forgot-password`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
};
