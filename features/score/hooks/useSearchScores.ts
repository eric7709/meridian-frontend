import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ScoreResponse, ScoreSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { scoreKeys } from "../utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";
import { termReportKeys } from "@/features/termReport/utils";

export const useSearchScores = (params?: ScoreSearchParams) =>
  useQuery({
    queryKey: scoreKeys.list(params),
    queryFn: async (): Promise<PageResponse<ScoreResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<ScoreResponse>>(apiPath(`/scores`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
