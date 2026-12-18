import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { LeaveRequestResponse, LeaveRequestSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { leaveRequestKeys } from "../utils";

export const useSearchLeaveRequests = (params?: LeaveRequestSearchParams, options?: { enabled?: boolean }) =>
  useQuery({
    queryKey: leaveRequestKeys.list(params),
    enabled: options?.enabled ?? true,
    queryFn: async (): Promise<PageResponse<LeaveRequestResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<LeaveRequestResponse>>(
        apiPath(`/leave`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
