import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { UserAccountRequest, UserResponse } from "../types";
import { userKeys } from "../utils";

export const useCreateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: UserAccountRequest): Promise<UserResponse> => {
      const { data } = await axiosInstance.post<UserResponse>(apiPath(`/users`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
};
