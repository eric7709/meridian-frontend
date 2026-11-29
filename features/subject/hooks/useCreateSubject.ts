import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SubjectRequest, SubjectResponse } from "../types";
import { subjectKeys } from "../utils";

export const useCreateSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: SubjectRequest): Promise<SubjectResponse> => {
      const { data } = await axiosInstance.post<SubjectResponse>(apiPath(`/subjects`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subjectKeys.all });
    },
  });
};
