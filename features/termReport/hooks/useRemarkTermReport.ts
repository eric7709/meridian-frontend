import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { RemarkRequest, TermReportResponse } from "../types";
import { termReportKeys } from "../utils";

export const useRemarkTermReport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: RemarkRequest;
    }): Promise<TermReportResponse> => {
      const { data } = await axiosInstance.put<TermReportResponse>(
        apiPath(`/term-reports/${vars.id}/remark`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: termReportKeys.all });
    },
  });
};
