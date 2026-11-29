import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SupportTicketResponse } from "../types";
import { supportTicketKeys } from "../utils";

export const useGetSupportTicket = (id?: number) =>
  useQuery({
    queryKey: supportTicketKeys.detail(id ?? 0),
    queryFn: async (): Promise<SupportTicketResponse> => {
      const { data } = await axiosInstance.get<SupportTicketResponse>(apiPath(`/support/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
