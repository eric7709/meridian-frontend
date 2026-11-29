import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StaffResponse, StaffSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { staffKeys } from "../utils";

export const useSearchStaff = (params?: StaffSearchParams) =>
  useQuery({
    queryKey: staffKeys.list(params),
    queryFn: async (): Promise<PageResponse<StaffResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<StaffResponse>>(apiPath(`/staff`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
