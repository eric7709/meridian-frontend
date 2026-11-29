import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { gradeScaleKeys } from "../utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useDeleteGradeScale = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<unknown> => {
      const { data } = await axiosInstance.delete<unknown>(
        apiPath(`/grading-scale/${id}`),
        undefined,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: gradeScaleKeys.all });
      void queryClient.invalidateQueries({ queryKey: resultSheetKeys.all });
    },
  });
};
