import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SupportTicketRequest, SupportTicketResponse } from "../types";
import { supportTicketKeys } from "../utils";

export const useCreateSupportTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: SupportTicketRequest): Promise<SupportTicketResponse> => {
      const { data } = await axiosInstance.post<SupportTicketResponse>(
        apiPath(`/support`),
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: supportTicketKeys.all });
    },
  });
};
