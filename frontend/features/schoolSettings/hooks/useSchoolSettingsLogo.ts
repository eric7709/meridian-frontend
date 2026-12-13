import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SchoolSettingsResponse } from "../types";
import { schoolSettingsKeys } from "../utils";

export const useSchoolSettingsLogo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File): Promise<SchoolSettingsResponse> => {
      const form = new FormData();
      form.append("file", file);
      const { data } = await axiosInstance.post<SchoolSettingsResponse>(
        apiPath(`/settings/logo`),
        form,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: schoolSettingsKeys.all });
    },
  });
};
