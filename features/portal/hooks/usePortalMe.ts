import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StudentResponse } from "@/features/student/types";
import { portalKeys } from "../utils";

export const usePortalMe = () =>
  useQuery({
    queryKey: portalKeys.me(),
    queryFn: async (): Promise<StudentResponse> => {
      const { data } = await axiosInstance.get<StudentResponse>(apiPath(`/students/me`));
      return data;
    },
  });
