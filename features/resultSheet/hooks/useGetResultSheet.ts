import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ResultSheetResponse } from "../types";
import { resultSheetKeys } from "../utils";
import { termReportKeys } from "@/features/termReport/utils";
import { scoreKeys } from "@/features/score/utils";

export const useGetResultSheet = (id?: number) =>
  useQuery({
    queryKey: resultSheetKeys.detail(id ?? 0),
    queryFn: async (): Promise<ResultSheetResponse> => {
      const { data } = await axiosInstance.get<ResultSheetResponse>(
        apiPath(`/result-sheets/${id}`),
      );
      return data;
    },
    enabled: Boolean(id),
  });
