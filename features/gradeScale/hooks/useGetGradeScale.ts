import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { GradeScaleResponse } from "../types";
import { gradeScaleKeys } from "../utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useGetGradeScale = (id?: number) =>
  useQuery({
    queryKey: gradeScaleKeys.detail(id ?? 0),
    queryFn: async (): Promise<GradeScaleResponse> => {
      const { data } = await axiosInstance.get<GradeScaleResponse>(apiPath(`/grading-scale/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
