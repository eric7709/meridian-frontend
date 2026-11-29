import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { GradeScaleRequest, GradeScaleResponse } from "../types";
import { gradeScaleKeys } from "../utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useCreateGradeScale = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: GradeScaleRequest): Promise<GradeScaleResponse> => {
      const { data } = await axiosInstance.post<GradeScaleResponse>(
        apiPath(`/grading-scale`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: gradeScaleKeys.all });
      void queryClient.invalidateQueries({ queryKey: resultSheetKeys.all });
    },
  });
};
