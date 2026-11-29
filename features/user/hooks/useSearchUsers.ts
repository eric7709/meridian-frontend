import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { UserResponse, UserSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { userKeys } from "../utils";

export const useSearchUsers = (params?: UserSearchParams) =>
  useQuery({
    queryKey: userKeys.list(params),
    queryFn: async (): Promise<PageResponse<UserResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<UserResponse>>(apiPath(`/users`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
