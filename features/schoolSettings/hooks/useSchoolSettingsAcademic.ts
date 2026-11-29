import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SchoolSettingsRequest, SchoolSettingsResponse } from "../types";
import { schoolSettingsKeys } from "../utils";

export const useSchoolSettingsAcademic = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: SchoolSettingsRequest): Promise<SchoolSettingsResponse> => {
      const { data } = await axiosInstance.put<SchoolSettingsResponse>(
        apiPath(`/settings/academic`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: schoolSettingsKeys.all });
    },
  });
};
