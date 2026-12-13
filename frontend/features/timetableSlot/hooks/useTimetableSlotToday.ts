import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TimetableSlotResponse } from "../types";
import { timetableSlotKeys } from "../utils";

export const useTimetableSlotToday = () =>
  useQuery({
    queryKey: timetableSlotKeys.today(),
    queryFn: async (): Promise<TimetableSlotResponse[]> => {
      const { data } = await axiosInstance.get<TimetableSlotResponse[]>(
        apiPath(`/timetable/me/today`),
      );
      return data;
    },
  });
