import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { LogoutRequest } from "../types";
import { authKeys } from "../utils";

export const useAuthLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LogoutRequest): Promise<unknown> => {
      const { data } = await axiosInstance.post<unknown>(apiPath(`/auth/logout`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: authKeys.all });
    },
  });
};
