import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AttendanceRegisterResponse } from "../types";
import { attendanceKeys } from "../utils";

export const useAttendanceToday = (params: { classId: number; termId?: number; date?: string }) =>
  useQuery({
    queryKey: attendanceKeys.today(params),
    queryFn: async (): Promise<AttendanceRegisterResponse> => {
      const { data } = await axiosInstance.get<AttendanceRegisterResponse>(
        apiPath(`/attendance/today`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
