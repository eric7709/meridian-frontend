import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TimetableSlotResponse } from "../types";
import { timetableSlotKeys } from "../utils";

export const useTimetableSlotDay = (params?: { day?: string }) =>
  useQuery({
    queryKey: timetableSlotKeys.myDay(params),
    queryFn: async (): Promise<TimetableSlotResponse[]> => {
      const { data } = await axiosInstance.get<TimetableSlotResponse[]>(apiPath(`/timetable/me`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
