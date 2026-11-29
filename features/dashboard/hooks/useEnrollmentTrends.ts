import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { EnrollmentTrendPoint } from "../types";
import { dashboardKeys } from "../utils";

// hook
export const useEnrollmentTrends = (years = 6) =>
  useQuery({
    queryKey: dashboardKeys.enrollmentTrends(years),
    queryFn: async (): Promise<EnrollmentTrendPoint[]> => {
      const { data } = await axiosInstance.get<EnrollmentTrendPoint[]>(
        apiPath("/dashboard/enrollment-trends"),
        { params: toQueryParams({ years }) },
      );
      return data;
    },
  });