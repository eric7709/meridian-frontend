import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SlotRequest, TimetableSlotResponse } from "../types";
import { timetableSlotKeys } from "../utils";

export const useUpdateTimetableSlot = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: SlotRequest;
    }): Promise<TimetableSlotResponse> => {
      const { data } = await axiosInstance.put<TimetableSlotResponse>(
        apiPath(`/timetable/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: timetableSlotKeys.all });
    },
  });
};
