import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { StaffRegistrationRequest, StaffResponse } from "../types";
import { staffKeys } from "../utils";
import { userKeys } from "@/features/user/utils";

/** Creates the login account and the staff profile together (POST /staff/register). */
export const useRegisterStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: StaffRegistrationRequest): Promise<StaffResponse> => {
      const { data } = await axiosInstance.post<StaffResponse>(apiPath(`/staff/register`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
      void queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
};
