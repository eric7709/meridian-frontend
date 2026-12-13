import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ResultSheetDraftRequest, ResultSheetResponse } from "../types";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useCreateResultSheet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ResultSheetDraftRequest): Promise<ResultSheetResponse> => {
      const { data } = await axiosInstance.post<ResultSheetResponse>(
        apiPath(`/result-sheets`),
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
