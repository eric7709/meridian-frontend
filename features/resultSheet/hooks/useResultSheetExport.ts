import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useResultSheetExport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<Blob> => {
      const { data } = await axiosInstance.get<Blob>(apiPath(`/result-sheets/${id}/export`), {
        responseType: "blob",
      });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: resultSheetKeys.all });
      void queryClient.invalidateQueries({ queryKey: termReportKeys.all });
      void queryClient.invalidateQueries({ queryKey: scoreKeys.all });
    },
  });
};
