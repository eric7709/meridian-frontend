import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, branchKeyPart } from "@/features/common/utils";
import type { BranchScopeOptions } from "@/features/common/types";
import type { FeeStructureItem, FeeStructureResponse } from "../types";
import { feePaymentKeys } from "../utils";

export const useFeeStructure = (termId?: number, scope?: BranchScopeOptions) =>
  useQuery({
    queryKey: [...feePaymentKeys.all, "structure", termId, ...branchKeyPart(scope?.branchId)],
    enabled: Boolean(termId) && (scope?.enabled ?? true),
    queryFn: async (): Promise<FeeStructureResponse[]> => {
      const { data } = await axiosInstance.get<FeeStructureResponse[]>(apiPath(`/fees/structures`), {
        params: { termId },
        branchId: scope?.branchId,
      });
      return data;
    },
  });

export const useSaveFeeStructure = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ branchId, ...payload }: { termId: number; items: FeeStructureItem[]; branchId?: string | number | null }) => {
      const { data } = await axiosInstance.put<FeeStructureResponse[]>(apiPath(`/fees/structures`), payload, { branchId });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: feePaymentKeys.all });
    },
  });
};
