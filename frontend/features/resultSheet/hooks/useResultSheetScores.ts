import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ScoreRoster } from "../types";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useResultSheetScores = (id?: number, params?: { search?: string; marked?: string }) =>
  useQuery({
    queryKey: resultSheetKeys.scores(id ?? 0, toQueryParams(params)),
    queryFn: async (): Promise<ScoreRoster> => {
      const { data } = await axiosInstance.get<ScoreRoster>(
        apiPath(`/result-sheets/${id}/scores`),
        { params: toQueryParams(params) },
      );
      return data;
    },
    enabled: Boolean(id),
  });
