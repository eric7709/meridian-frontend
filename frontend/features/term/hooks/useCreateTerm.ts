import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TermRequest, TermResponse } from "../types";
import { termKeys } from "../utils";
import { timetableSlotKeys } from "@/features/timetableSlot/utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useCreateTerm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: TermRequest): Promise<TermResponse> => {
      const { data } = await axiosInstance.post<TermResponse>(apiPath(`/terms`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: termKeys.all });
      void queryClient.invalidateQueries({ queryKey: timetableSlotKeys.all });
      void queryClient.invalidateQueries({ queryKey: resultSheetKeys.all });
    },
  });
};
