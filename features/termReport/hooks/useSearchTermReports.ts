import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TermReportResponse, TermReportSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { termReportKeys } from "../utils";

export const useSearchTermReports = (params?: TermReportSearchParams) =>
  useQuery({
    queryKey: termReportKeys.list(params),
    queryFn: async (): Promise<PageResponse<TermReportResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<TermReportResponse>>(
        apiPath(`/term-reports`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
