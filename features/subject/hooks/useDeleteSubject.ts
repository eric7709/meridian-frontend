import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { subjectKeys } from "../utils";

export const useDeleteSubject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<unknown> => {
      const { data } = await axiosInstance.delete<unknown>(apiPath(`/subjects/${id}`), undefined);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: subjectKeys.all });
    },
  });
};
