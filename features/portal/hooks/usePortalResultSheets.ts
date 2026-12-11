import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { PageResponse } from "@/features/common/types";
import type { ResultSheetResponse, ResultSheetSearchParams } from "@/features/resultSheet/types";
import { portalKeys } from "../utils";

export const usePortalResultSheets = (params?: ResultSheetSearchParams) =>
  useQuery({
    queryKey: portalKeys.teacherResultSheets(params),
    queryFn: async (): Promise<PageResponse<ResultSheetResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<ResultSheetResponse>>(
        apiPath(`/teachers/me/result-sheets`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
