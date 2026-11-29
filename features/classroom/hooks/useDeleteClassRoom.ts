import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { classroomKeys } from "../utils";

export const useDeleteClassRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<unknown> => {
      const { data } = await axiosInstance.delete<unknown>(apiPath(`/classes/${id}`), undefined);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: classroomKeys.all });
    },
  });
};
