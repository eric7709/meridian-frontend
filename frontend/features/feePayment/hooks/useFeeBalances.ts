import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { PageResponse } from "@/features/common/types";
import type { FeeBalance, FeeBalanceSearchParams } from "../types";
import { feePaymentKeys } from "../utils";

/** Who owes what for a term (admin). Needs a term, so it stays idle until one is chosen. */
export const useFeeBalances = (params: FeeBalanceSearchParams) =>
  useQuery({
    queryKey: [...feePaymentKeys.all, "balances", params],
    enabled: Boolean(params.termId),
    queryFn: async (): Promise<PageResponse<FeeBalance>> => {
      const { data } = await axiosInstance.get<PageResponse<FeeBalance>>(apiPath(`/fees/balances`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });

/** One student's balance for a term. Pass studentId 0 as a student to mean "me". */
export const useStudentFeeBalance = (studentId?: number, termId?: number) =>
  useQuery({
    queryKey: [...feePaymentKeys.all, "balance", studentId, termId],
    enabled: studentId !== undefined && studentId !== null,
    retry: false,
    queryFn: async (): Promise<FeeBalance> => {
      const { data } = await axiosInstance.get<FeeBalance>(apiPath(`/fees/students/${studentId}/balance`), {
        params: toQueryParams({ termId }),
      });
      return data;
    },
  });
