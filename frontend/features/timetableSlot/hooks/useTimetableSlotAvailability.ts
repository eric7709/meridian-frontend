import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { DayOfWeek, SlotAvailabilityResponse } from "../types";

export interface SlotAvailabilityParams {
  assignmentId?: number; termId?: number; dayOfWeek?: DayOfWeek;
  startTime?: string; endTime?: string; excludeSlotId?: number;
}

export const useTimetableSlotAvailability = (params: SlotAvailabilityParams) =>
  useQuery({
    queryKey: ["timetable", "availability", params],
    queryFn: async (): Promise<SlotAvailabilityResponse> => {
      const { data } = await axiosInstance.get<SlotAvailabilityResponse>(
        apiPath("/timetable/availability"), { params: toQueryParams(params) },
      );
      return data;
    },
    enabled: Boolean(params.assignmentId && params.termId && params.dayOfWeek && params.startTime && params.endTime && params.startTime < params.endTime),
    staleTime: 0,
    refetchOnWindowFocus: true,
  });
