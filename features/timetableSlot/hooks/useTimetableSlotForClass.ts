import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TimetableSlotResponse } from "../types";
import { timetableSlotKeys } from "../utils";

export const useTimetableSlotForClass = (classId?: number, params?: { termId?: number }) =>
  useQuery({
    queryKey: timetableSlotKeys.detail(classId ?? 0),
    queryFn: async (): Promise<TimetableSlotResponse[]> => {
      const { data } = await axiosInstance.get<TimetableSlotResponse[]>(
        apiPath(`/classes/${classId}/timetable`),
        { params: toQueryParams(params) },
      );
      return data;
    },
    enabled: Boolean(classId),
  });
