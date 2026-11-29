import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { FeePaymentResponse } from "../types";
import { feePaymentKeys } from "../utils";

export const useFeePaymentForStudent = (studentId?: number) =>
  useQuery({
    queryKey: feePaymentKeys.detail(studentId ?? 0),
    queryFn: async (): Promise<FeePaymentResponse[]> => {
      const { data } = await axiosInstance.get<FeePaymentResponse[]>(
        apiPath(`/fees/students/${studentId}`),
      );
      return data;
    },
    enabled: Boolean(studentId),
  });
