import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StudentResults } from "@/features/student/types";
import { portalKeys } from "../utils";

export const usePortalHistoryFor = (
  studentId?: number,
  params?: { sessionId?: number; term?: string },
) =>
  useQuery({
    queryKey: portalKeys.historyFor(studentId ?? 0, params),
    queryFn: async (): Promise<StudentResults> => {
      const { data } = await axiosInstance.get<StudentResults>(
        apiPath(`/students/${studentId}/results/history`),
        { params: toQueryParams(params) },
      );
      return data;
    },
    enabled: Boolean(studentId),
  });
