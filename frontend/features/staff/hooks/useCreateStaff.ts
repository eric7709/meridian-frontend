import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StaffRequest, StaffResponse } from "../types";
import { staffKeys } from "../utils";

export const useCreateStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: StaffRequest): Promise<StaffResponse> => {
      const { data } = await axiosInstance.post<StaffResponse>(apiPath(`/staff`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
    },
  });
};
