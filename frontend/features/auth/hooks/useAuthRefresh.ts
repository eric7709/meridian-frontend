import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { RefreshTokenRequest, TokenResponse } from "../types";
import { authKeys } from "../utils";

export const useAuthRefresh = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: RefreshTokenRequest): Promise<TokenResponse> => {
      const { data } = await axiosInstance.post<TokenResponse>(apiPath(`/auth/refresh`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
};
