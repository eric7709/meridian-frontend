import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AcademicSessionRequest, AcademicSessionResponse } from "../types";
import { academicSessionKeys } from "../utils";

export const useCreateAcademicSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: AcademicSessionRequest): Promise<AcademicSessionResponse> => {
      const { data } = await axiosInstance.post<AcademicSessionResponse>(
        apiPath(`/sessions`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: academicSessionKeys.all });
    },
  });
};
