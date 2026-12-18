import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SlotRequest, TimetableSlotResponse } from "../types";
import { timetableSlotKeys } from "../utils";

export const useCreateTimetableSlot = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: SlotRequest): Promise<TimetableSlotResponse> => {
      const { data } = await axiosInstance.post<TimetableSlotResponse>(
        apiPath(`/timetable`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: timetableSlotKeys.all });
    },
  });
};
