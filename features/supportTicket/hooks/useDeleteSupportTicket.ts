import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { supportTicketKeys } from "../utils";

export const useDeleteSupportTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number): Promise<unknown> => {
      const { data } = await axiosInstance.delete<unknown>(apiPath(`/support/${id}`), undefined);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: supportTicketKeys.all });
    },
  });
};
