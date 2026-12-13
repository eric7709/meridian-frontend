import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StaffResponse } from "../types";
import { staffKeys } from "../utils";

export const useGetStaff = (id?: number) =>
  useQuery({
    queryKey: staffKeys.detail(id ?? 0),
    queryFn: async (): Promise<StaffResponse> => {
      const { data } = await axiosInstance.get<StaffResponse>(apiPath(`/staff/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
