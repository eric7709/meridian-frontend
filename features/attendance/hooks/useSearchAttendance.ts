import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AttendanceResponse, AttendanceSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { attendanceKeys } from "../utils";

export const useSearchAttendance = (params?: AttendanceSearchParams) =>
  useQuery({
    queryKey: attendanceKeys.list(params),
    queryFn: async (): Promise<PageResponse<AttendanceResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<AttendanceResponse>>(
        apiPath(`/attendance`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
