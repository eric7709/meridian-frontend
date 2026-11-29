import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SupportTicketRequest, SupportTicketResponse } from "../types";
import { supportTicketKeys } from "../utils";

export const useUpdateSupportTicket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: SupportTicketRequest;
    }): Promise<SupportTicketResponse> => {
      const { data } = await axiosInstance.put<SupportTicketResponse>(
        apiPath(`/support/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: supportTicketKeys.all });
    },
  });
};
