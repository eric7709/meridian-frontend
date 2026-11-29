import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { GradeScaleRequest, GradeScaleResponse } from "../types";
import { gradeScaleKeys } from "../utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useUpdateGradeScale = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: GradeScaleRequest;
    }): Promise<GradeScaleResponse> => {
      const { data } = await axiosInstance.put<GradeScaleResponse>(
        apiPath(`/grading-scale/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: gradeScaleKeys.all });
      void queryClient.invalidateQueries({ queryKey: resultSheetKeys.all });
    },
  });
};
