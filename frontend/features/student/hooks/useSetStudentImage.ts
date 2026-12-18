import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { StudentResponse } from "../types";
import { studentKeys } from "../utils";

/** Saves an already-uploaded photo link on a student; an empty link removes the photo. */
export const useSetStudentImage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (vars: { id: number; imageUrl: string }): Promise<StudentResponse> => {
      const { data } = await axiosInstance.patch<StudentResponse>(apiPath(`/students/${vars.id}/image`), { imageUrl: vars.imageUrl });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: studentKeys.all });
    },
  });
};
