import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ResultSheetResponse, ResultSheetSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useSearchResultSheets = (params?: ResultSheetSearchParams) =>
  useQuery({
    queryKey: resultSheetKeys.list(params),
    queryFn: async (): Promise<PageResponse<ResultSheetResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<ResultSheetResponse>>(
        apiPath(`/result-sheets`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
