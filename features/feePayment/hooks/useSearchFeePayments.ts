import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { FeePaymentResponse, FeePaymentSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { feePaymentKeys } from "../utils";

export const useSearchFeePayments = (params?: FeePaymentSearchParams) =>
  useQuery({
    queryKey: feePaymentKeys.list(params),
    queryFn: async (): Promise<PageResponse<FeePaymentResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<FeePaymentResponse>>(
        apiPath(`/fees/payments`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
