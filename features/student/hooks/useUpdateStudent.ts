import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StudentRequest, StudentResponse } from "../types";
import { studentKeys } from "../utils";

export const useUpdateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: { id: number; payload: StudentRequest }): Promise<StudentResponse> => {
      const { data } = await axiosInstance.put<StudentResponse>(
        apiPath(`/students/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: studentKeys.all });
    },
  });
};
