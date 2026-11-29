import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ResetPasswordRequest } from "../types";
import { authKeys } from "../utils";

export const useAuthResetPassword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ResetPasswordRequest): Promise<unknown> => {
      const { data } = await axiosInstance.post<unknown>(apiPath(`/auth/reset-password`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
};
