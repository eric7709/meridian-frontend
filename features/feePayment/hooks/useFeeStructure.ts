import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { FeeStructureItem, FeeStructureResponse } from "../types";
import { feePaymentKeys } from "../utils";

export const useFeeStructure = (termId?: number) =>
  useQuery({
    queryKey: [...feePaymentKeys.all, "structure", termId],
    enabled: Boolean(termId),
    queryFn: async (): Promise<FeeStructureResponse[]> => {
      const { data } = await axiosInstance.get<FeeStructureResponse[]>(apiPath(`/fees/structures`), {
        params: { termId },
      });
      return data;
    },
  });

export const useSaveFeeStructure = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { termId: number; items: FeeStructureItem[] }) => {
      const { data } = await axiosInstance.put<FeeStructureResponse[]>(apiPath(`/fees/structures`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: feePaymentKeys.all });
    },
  });
};
