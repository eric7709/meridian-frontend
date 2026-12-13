import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { LeaveRequest, LeaveRequestResponse } from "../types";
import { leaveRequestKeys } from "../utils";

export const useLeaveRequestRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LeaveRequest): Promise<LeaveRequestResponse> => {
      const { data } = await axiosInstance.post<LeaveRequestResponse>(apiPath(`/leave`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: leaveRequestKeys.all });
    },
  });
};
