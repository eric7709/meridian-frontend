import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SubjectRequest, SubjectResponse } from "../types";
import { subjectKeys } from "../utils";

export const useUpdateSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: { id: number; payload: SubjectRequest }): Promise<SubjectResponse> => {
      const { data } = await axiosInstance.put<SubjectResponse>(
        apiPath(`/subjects/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subjectKeys.all });
    },
  });
};
