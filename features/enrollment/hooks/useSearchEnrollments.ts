import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { EnrollmentResponse, EnrollmentSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { enrollmentKeys } from "../utils";

export const useSearchEnrollments = (params?: EnrollmentSearchParams) =>
  useQuery({
    queryKey: enrollmentKeys.list(params),
    queryFn: async (): Promise<PageResponse<EnrollmentResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<EnrollmentResponse>>(
        apiPath(`/enrollments`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
