import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { FeePaymentRequest, FeePaymentResponse } from "../types";
import { feePaymentKeys } from "../utils";

export const useRecordFeePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: FeePaymentRequest): Promise<FeePaymentResponse> => {
      const { data } = await axiosInstance.post<FeePaymentResponse>(
        apiPath(`/fees/payments`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: feePaymentKeys.all });
    },
  });
};
