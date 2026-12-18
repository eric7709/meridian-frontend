import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { RejectSheetRequest, ResultSheetResponse } from "../types";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useRejectResultSheet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: RejectSheetRequest;
    }): Promise<ResultSheetResponse> => {
      const { data } = await axiosInstance.patch<ResultSheetResponse>(
        apiPath(`/result-sheets/${vars.id}/reject`),
        vars.payload,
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
