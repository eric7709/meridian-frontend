import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { StaffResponse } from "../types";
import { staffKeys } from "../utils";

/** Saves an already-uploaded photo link on a staff member; an empty link removes the photo. */
export const useSetStaffImage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: number; imageUrl: string }): Promise<StaffResponse> => {
      const { data } = await axiosInstance.patch<StaffResponse>(apiPath(`/staff/${vars.id}/image`), { imageUrl: vars.imageUrl });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: staffKeys.all });
    },
  });
};
