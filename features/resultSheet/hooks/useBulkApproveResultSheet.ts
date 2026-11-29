import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useBulkApproveResultSheet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: number[]): Promise<number[]> => {
      const { data } = await axiosInstance.post<number[]>(
        apiPath(`/result-sheets/bulk-approve`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: resultSheetKeys.all });
      void queryClient.invalidateQueries({ queryKey: termReportKeys.all });
      void queryClient.invalidateQueries({ queryKey: scoreKeys.all });
    },
  });
};
