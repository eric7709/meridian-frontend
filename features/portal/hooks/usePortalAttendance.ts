import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AttendanceSummary } from "@/features/attendance/types";
import { portalKeys } from "../utils";

export const usePortalAttendance = (params?: { termId?: number }) =>
  useQuery({
    queryKey: portalKeys.attendance(params),
    queryFn: async (): Promise<AttendanceSummary> => {
      const { data } = await axiosInstance.get<AttendanceSummary>(
        apiPath(`/students/me/attendance/summary`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });