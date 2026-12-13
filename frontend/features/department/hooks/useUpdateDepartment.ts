import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { DepartmentRequest, DepartmentResponse } from "../types";
import { departmentKeys } from "../utils";

export const useUpdateDepartment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: DepartmentRequest;
    }): Promise<DepartmentResponse> => {
      const { data } = await axiosInstance.put<DepartmentResponse>(
        apiPath(`/departments/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: departmentKeys.all });
    },
  });
};
