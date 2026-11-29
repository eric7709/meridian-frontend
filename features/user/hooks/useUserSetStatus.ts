import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { UserResponse } from "../types";
import { userKeys } from "../utils";

export const useUserSetStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: { id: number; active: boolean }): Promise<UserResponse> => {
      const { data } = await axiosInstance.patch<UserResponse>(
        apiPath(`/users/${vars.id}/status`),
        undefined,
        { params: toQueryParams({ active: vars.active }) },
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
};
