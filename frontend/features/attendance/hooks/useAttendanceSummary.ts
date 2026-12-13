import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AttendanceSummary } from "../types";
import { attendanceKeys } from "../utils";

export const useAttendanceSummary = (params: { classId: number; termId?: number }) =>
  useQuery({
    queryKey: attendanceKeys.summary(params),
    queryFn: async (): Promise<AttendanceSummary> => {
      const { data } = await axiosInstance.get<AttendanceSummary>(apiPath(`/attendance/summary`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
