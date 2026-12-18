import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AuditLogResponse, AuditLogSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { auditLogKeys } from "../utils";

export const useSearchAuditLogs = (params?: AuditLogSearchParams) =>
  useQuery({
    queryKey: auditLogKeys.list(params),
    queryFn: async (): Promise<PageResponse<AuditLogResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<AuditLogResponse>>(
        apiPath(`/audit-logs`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  }); 
