import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, branchKeyPart, toQueryParams } from "@/features/common/utils";
import type { TeachingAssignmentResponse, TeachingAssignmentSearchParams } from "../types";
import type { BranchScopeOptions, PageResponse } from "@/features/common/types";
import { teachingAssignmentKeys } from "../utils";

export const useSearchTeachingAssignments = (params?: TeachingAssignmentSearchParams, scope?: BranchScopeOptions) =>
  useQuery({
    queryKey: [...teachingAssignmentKeys.list(params), ...branchKeyPart(scope?.branchId)],
    enabled: scope?.enabled ?? true,
    queryFn: async (): Promise<PageResponse<TeachingAssignmentResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<TeachingAssignmentResponse>>(
        apiPath(`/assignments`),
        { params: toQueryParams(params), branchId: scope?.branchId },
      );
      return data;
    },
  });
