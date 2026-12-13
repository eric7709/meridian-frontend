import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, branchKeyPart, toQueryParams } from "@/features/common/utils";
import type { StaffResponse, StaffSearchParams } from "../types";
import type { BranchScopeOptions, PageResponse } from "@/features/common/types";
import { staffKeys } from "../utils";

export const useSearchStaff = (params?: StaffSearchParams, scope?: BranchScopeOptions) =>
  useQuery({
    queryKey: [...staffKeys.list(params), ...branchKeyPart(scope?.branchId)],
    enabled: scope?.enabled ?? true,
    queryFn: async (): Promise<PageResponse<StaffResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<StaffResponse>>(apiPath(`/staff`), {
        params: toQueryParams(params),
        branchId: scope?.branchId,
      });
      return data;
    },
  });
