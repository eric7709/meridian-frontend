import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { UserResponse } from "../types";
import { userKeys } from "../utils";

export const useGetUser = (id?: number) =>
  useQuery({
    queryKey: userKeys.detail(id ?? 0),
    queryFn: async (): Promise<UserResponse> => {
      const { data } = await axiosInstance.get<UserResponse>(apiPath(`/users/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
