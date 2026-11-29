import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { EnrollmentResponse } from "@/features/enrollment/types";
import { portalKeys } from "../utils";

export const usePortalEnrollments = () =>
  useQuery({
    queryKey: portalKeys.all,
    queryFn: async (): Promise<EnrollmentResponse[]> => {
      const { data } = await axiosInstance.get<EnrollmentResponse[]>(
        apiPath(`/students/me/enrollments`),
      );
      return data;
    },
  });
