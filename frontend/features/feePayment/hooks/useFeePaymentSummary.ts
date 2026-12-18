import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { FeeSummary, FeeSummaryParams } from "../types";
import { feePaymentKeys } from "../utils";

export const useFeePaymentSummary = (params?: FeeSummaryParams) =>
  useQuery({
    queryKey: [...feePaymentKeys.all, "summary", params],
    queryFn: async (): Promise<FeeSummary> => {
      const { data } = await axiosInstance.get<FeeSummary>(apiPath(`/fees/summary`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
