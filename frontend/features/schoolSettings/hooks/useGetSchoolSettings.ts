import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SchoolSettingsResponse } from "../types";
import { schoolSettingsKeys } from "../utils";

export const useGetSchoolSettings = () =>
  useQuery({
    queryKey: schoolSettingsKeys.all,
    queryFn: async (): Promise<SchoolSettingsResponse> => {
      const { data } = await axiosInstance.get<SchoolSettingsResponse>(apiPath(`/settings`));
      return data;
    },
  });
