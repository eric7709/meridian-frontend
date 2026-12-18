import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TermResponse, TermSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { termKeys } from "../utils";
import { timetableSlotKeys } from "@/features/timetableSlot/utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useSearchTerms = (params?: TermSearchParams) =>
  useQuery({
    queryKey: termKeys.list(params),
    queryFn: async (): Promise<PageResponse<TermResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<TermResponse>>(apiPath(`/terms`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
