import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { DepartmentResponse } from "../types";
import { departmentKeys } from "../utils";

export const useGetDepartment = (id?: number) =>
  useQuery({
    queryKey: departmentKeys.detail(id ?? 0),
    queryFn: async (): Promise<DepartmentResponse> => {
      const { data } = await axiosInstance.get<DepartmentResponse>(apiPath(`/departments/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
