import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StudentRequest, StudentResponse } from "../types";
import { studentKeys } from "../utils";

export const useCreateStudent = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: StudentRequest): Promise<StudentResponse> => {
      const { data } = await axiosInstance.post<StudentResponse>(apiPath(`/students`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: studentKeys.all });
    },
  });
};
