import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AuditLogResponse } from "../types";
import { auditLogKeys } from "../utils";

/** Optional day range (`YYYY-MM-DD`, both ends inclusive) for the newest entries inside it. */
export interface AuditLogRecentParams {
  from?: string;
  to?: string;
}

// hook
export const useAuditLogRecent = (params?: AuditLogRecentParams) =>
  useQuery({
    queryKey: [...auditLogKeys.recent(), params ?? {}],
    queryFn: async (): Promise<AuditLogResponse[]> => {
      const { data } = await axiosInstance.get<AuditLogResponse[]>(apiPath("/activity/recent"), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
