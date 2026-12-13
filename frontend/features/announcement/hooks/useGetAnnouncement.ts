import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AnnouncementResponse } from "../types";
import { announcementKeys } from "../utils";

export const useGetAnnouncement = (id?: number) =>
  useQuery({
    queryKey: announcementKeys.detail(id ?? 0),
    queryFn: async (): Promise<AnnouncementResponse> => {
      const { data } = await axiosInstance.get<AnnouncementResponse>(
        apiPath(`/announcements/${id}`),
      );
      return data;
    },
    enabled: Boolean(id),
  });
