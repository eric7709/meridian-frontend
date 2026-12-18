import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AttendanceRegisterRequest, AttendanceResponse } from "../types";
import { attendanceKeys } from "../utils";

export const useMarkAttendance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: AttendanceRegisterRequest): Promise<AttendanceResponse[]> => {
      const { data } = await axiosInstance.post<AttendanceResponse[]>(
        apiPath(`/attendance`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: attendanceKeys.all });
    },
  });
};
