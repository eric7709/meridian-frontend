import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { LeaveRequestResponse, LeaveStatus } from "../types";
import { leaveRequestKeys } from "../utils";

export const useDecideLeaveRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      status: LeaveStatus;
    }): Promise<LeaveRequestResponse> => {
      const { data } = await axiosInstance.patch<LeaveRequestResponse>(
        apiPath(`/leave/${vars.id}/decide`),
        undefined,
        { params: toQueryParams({ status: vars.status }) },
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: leaveRequestKeys.all });
    },
  });
};
