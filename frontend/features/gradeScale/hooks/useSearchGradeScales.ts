import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { GradeScaleResponse, GradeScaleSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { gradeScaleKeys } from "../utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useSearchGradeScales = (params?: GradeScaleSearchParams) =>
  useQuery({
    queryKey: gradeScaleKeys.list(params),
    queryFn: async (): Promise<PageResponse<GradeScaleResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<GradeScaleResponse>>(
        apiPath(`/grading-scale`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
