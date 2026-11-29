import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StaffRequest, StaffResponse } from "../types";
import { staffKeys } from "../utils";

export const useUpdateStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: { id: number; payload: StaffRequest }): Promise<StaffResponse> => {
      const { data } = await axiosInstance.put<StaffResponse>(
        apiPath(`/staff/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
    },
  });
};
