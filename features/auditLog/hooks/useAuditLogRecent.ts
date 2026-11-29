import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath} from "@/features/common/utils";
import type { AuditLogResponse } from "../types";
import { auditLogKeys } from "../utils";

// hook
export const useAuditLogRecent = () =>
  useQuery({
    queryKey: auditLogKeys.recent(),
    queryFn: async (): Promise<AuditLogResponse[]> => {
      const { data } = await axiosInstance.get<AuditLogResponse[]>(apiPath('/activity/recent'));
      return data;
    },
  });