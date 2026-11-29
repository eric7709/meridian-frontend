import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SupportTicketResponse, SupportTicketSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { supportTicketKeys } from "../utils";

export const useSearchSupportTickets = (params?: SupportTicketSearchParams) =>
  useQuery({
    queryKey: supportTicketKeys.list(params),
    queryFn: async (): Promise<PageResponse<SupportTicketResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<SupportTicketResponse>>(
        apiPath(`/support`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
