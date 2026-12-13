import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import { feePaymentKeys } from "../utils";

export interface OnlinePaymentInitRequest { termId?: number; amount: number; instalments?: number }
export interface OnlinePaymentInitResponse { authorizationUrl: string; reference: string }
export interface OnlinePaymentResult { status: "SUCCESS" | "FAILED" | "PENDING"; reference: string; amount: number; message: string }

/** Starts a Paystack payment. The caller sends the browser to `authorizationUrl`. */
export const useStartOnlinePayment = () =>
  useMutation({
    mutationFn: async (payload: OnlinePaymentInitRequest): Promise<OnlinePaymentInitResponse> =>
      (await axiosInstance.post<OnlinePaymentInitResponse>(apiPath("/fees/online/initialize"), payload)).data,
  });

/** Asks the server what Paystack says about a payment; the server records it when it succeeded. */
export const useVerifyOnlinePayment = (reference?: string | null) => {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: [...feePaymentKeys.all, "online", reference],
    enabled: Boolean(reference),
    retry: false,
    queryFn: async (): Promise<OnlinePaymentResult> => {
      const { data } = await axiosInstance.get<OnlinePaymentResult>(apiPath(`/fees/online/verify/${reference}`));
      void queryClient.invalidateQueries({ queryKey: feePaymentKeys.all });
      return data;
    },
  });
};
