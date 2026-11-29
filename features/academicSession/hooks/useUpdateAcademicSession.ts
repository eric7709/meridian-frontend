import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AcademicSessionRequest, AcademicSessionResponse } from "../types";
import { academicSessionKeys } from "../utils";

export const useUpdateAcademicSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: AcademicSessionRequest;
    }): Promise<AcademicSessionResponse> => {
      const { data } = await axiosInstance.put<AcademicSessionResponse>(
        apiPath(`/sessions/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: academicSessionKeys.all });
    },
  });
};
