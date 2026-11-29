import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TeachingAssignmentResponse, TeachingAssignmentSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { teachingAssignmentKeys } from "../utils";

export const useSearchTeachingAssignments = (params?: TeachingAssignmentSearchParams) =>
  useQuery({
    queryKey: teachingAssignmentKeys.list(params),
    queryFn: async (): Promise<PageResponse<TeachingAssignmentResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<TeachingAssignmentResponse>>(
        apiPath(`/assignments`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
