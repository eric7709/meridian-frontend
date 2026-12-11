import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { BulkTeachingAssignmentRequest, BulkTeachingAssignmentResult } from "../types";
import { teachingAssignmentKeys } from "../utils";

/** Assigns several teachers to one subject, class and session in one request. */
export const useBulkCreateTeachingAssignments = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: BulkTeachingAssignmentRequest): Promise<BulkTeachingAssignmentResult> => {
      const { data } = await axiosInstance.post<BulkTeachingAssignmentResult>(apiPath(`/assignments/bulk`), payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: teachingAssignmentKeys.all });
    },
  });
};
