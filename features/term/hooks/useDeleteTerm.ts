import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { termKeys } from "../utils";
import { timetableSlotKeys } from "@/features/timetableSlot/utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useDeleteTerm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<unknown> => {
      const { data } = await axiosInstance.delete<unknown>(apiPath(`/terms/${id}`), undefined);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: termKeys.all });
      void queryClient.invalidateQueries({ queryKey: timetableSlotKeys.all });
      void queryClient.invalidateQueries({ queryKey: resultSheetKeys.all });
    },
  });
};
