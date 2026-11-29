import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TeachingAssignmentRequest, TeachingAssignmentResponse } from "../types";
import { teachingAssignmentKeys } from "../utils";

export const useCreateTeachingAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: TeachingAssignmentRequest): Promise<TeachingAssignmentResponse> => {
      const { data } = await axiosInstance.post<TeachingAssignmentResponse>(
        apiPath(`/assignments`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teachingAssignmentKeys.all });
    },
  });
};
