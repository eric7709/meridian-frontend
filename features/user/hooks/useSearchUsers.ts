import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, branchKeyPart, toQueryParams } from "@/features/common/utils";
import type { UserResponse, UserSearchParams } from "../types";
import type { BranchScopeOptions, PageResponse } from "@/features/common/types";
import { userKeys } from "../utils";

export const useSearchUsers = (params?: UserSearchParams, scope?: BranchScopeOptions) =>
  useQuery({
    queryKey: [...userKeys.list(params), ...branchKeyPart(scope?.branchId)],
    enabled: scope?.enabled ?? true,
    queryFn: async (): Promise<PageResponse<UserResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<UserResponse>>(apiPath(`/users`), {
        params: toQueryParams(params),
        branchId: scope?.branchId,
      });
      return data;
    },
  });
