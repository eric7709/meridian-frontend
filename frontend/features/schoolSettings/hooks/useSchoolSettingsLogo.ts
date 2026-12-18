import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { SchoolSettingsResponse } from "../types";
import { schoolSettingsKeys } from "../utils";

/** Saves an already-uploaded logo link; an empty link removes the logo. */
export const useSchoolSettingsLogo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (imageUrl: string): Promise<SchoolSettingsResponse> => {
      const { data } = await axiosInstance.patch<SchoolSettingsResponse>(apiPath(`/settings/logo`), { imageUrl });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: schoolSettingsKeys.all });
    },
  });
};
