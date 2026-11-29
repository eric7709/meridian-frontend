import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { DepartmentResponse, DepartmentSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { departmentKeys } from "../utils";

export const useSearchDepartments = (params?: DepartmentSearchParams) =>
  useQuery({
    queryKey: departmentKeys.list(params),
    queryFn: async (): Promise<PageResponse<DepartmentResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<DepartmentResponse>>(
        apiPath(`/departments`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
