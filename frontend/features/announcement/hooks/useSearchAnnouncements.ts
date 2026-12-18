import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AnnouncementResponse, AnnouncementSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { announcementKeys } from "../utils";

export const useSearchAnnouncements = (params?: AnnouncementSearchParams) =>
  useQuery({
    queryKey: announcementKeys.list(params),
    queryFn: async (): Promise<PageResponse<AnnouncementResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<AnnouncementResponse>>(
        apiPath(`/announcements`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
