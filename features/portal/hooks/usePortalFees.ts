import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { FeePaymentResponse } from "@/features/feePayment/types";
import { portalKeys } from "../utils";

export const usePortalFees = () =>
  useQuery({
    queryKey: portalKeys.fees(),
    queryFn: async (): Promise<FeePaymentResponse[]> => {
      const { data } = await axiosInstance.get<FeePaymentResponse[]>(apiPath(`/students/me/fees`));
      return data;
    },
  });
