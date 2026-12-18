import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TimetableSlotResponse, TimetableSlotSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { timetableSlotKeys } from "../utils";

export const useSearchTimetableSlots = (params?: TimetableSlotSearchParams) =>
  useQuery({
    queryKey: timetableSlotKeys.list(params),
    queryFn: async (): Promise<PageResponse<TimetableSlotResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<TimetableSlotResponse>>(
        apiPath(`/timetable`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
