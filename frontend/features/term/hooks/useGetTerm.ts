import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TermResponse } from "../types";
import { termKeys } from "../utils";
import { timetableSlotKeys } from "@/features/timetableSlot/utils";
import { resultSheetKeys } from "@/features/resultSheet/utils";

export const useGetTerm = (id?: number) =>
  useQuery({
    queryKey: termKeys.detail(id ?? 0),
    queryFn: async (): Promise<TermResponse> => {
      const { data } = await axiosInstance.get<TermResponse>(apiPath(`/terms/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
