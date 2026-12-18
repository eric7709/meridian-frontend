import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { UploadScoresResult } from "../types";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useUploadResultSheet = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: { id: number; file: File }): Promise<UploadScoresResult> => {
      const form = new FormData();
      form.append("file", vars.file);
      const { data } = await axiosInstance.post<UploadScoresResult>(
        apiPath(`/result-sheets/${vars.id}/scores/upload`),
        form,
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
