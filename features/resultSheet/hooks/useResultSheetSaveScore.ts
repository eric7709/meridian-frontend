import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ScoreEntryRequest, ScoreResponse } from "@/features/score/types";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useResultSheetSaveScore = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      studentId: number;
      payload: ScoreEntryRequest;
    }): Promise<ScoreResponse> => {
      const { data } = await axiosInstance.put<ScoreResponse>(
        apiPath(`/result-sheets/${vars.id}/scores/${vars.studentId}`),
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
