import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StaffResponse } from "../types";
import { staffKeys } from "../utils";

/** Activate or deactivate a staff member's login without deleting their records. */
export const useSetStaffStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: { id: number; active: boolean }): Promise<StaffResponse> => {
      const { data } = await axiosInstance.patch<StaffResponse>(
        apiPath(`/staff/${vars.id}/status`),
        undefined,
        { params: toQueryParams({ active: vars.active }) },
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
    },
  });
};
