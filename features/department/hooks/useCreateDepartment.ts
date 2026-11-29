import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { DepartmentRequest, DepartmentResponse } from "../types";
import { departmentKeys } from "../utils";

export const useCreateDepartment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: DepartmentRequest): Promise<DepartmentResponse> => {
      const { data } = await axiosInstance.post<DepartmentResponse>(
        apiPath(`/departments`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: departmentKeys.all });
    },
  });
};
