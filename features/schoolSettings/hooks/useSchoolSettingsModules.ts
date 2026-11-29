import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ModulesRequest, SchoolSettingsResponse } from "../types";
import { schoolSettingsKeys } from "../utils";

export const useSchoolSettingsModules = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ModulesRequest): Promise<SchoolSettingsResponse> => {
      const { data } = await axiosInstance.put<SchoolSettingsResponse>(
        apiPath(`/settings/modules`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: schoolSettingsKeys.all });
    },
  });
};
