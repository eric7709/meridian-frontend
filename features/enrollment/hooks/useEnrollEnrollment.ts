import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { EnrollmentRequest, EnrollmentResponse } from "../types";
import { enrollmentKeys } from "../utils";

export const useEnrollEnrollment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: EnrollmentRequest): Promise<EnrollmentResponse> => {
      const { data } = await axiosInstance.post<EnrollmentResponse>(
        apiPath(`/enrollments`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: enrollmentKeys.all });
    },
  });
};
