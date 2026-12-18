import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AnnouncementResponse } from "../types";
import { announcementKeys } from "../utils";

export const useAnnouncementFeed = () =>
  useQuery({
    queryKey: announcementKeys.all,
    queryFn: async (): Promise<AnnouncementResponse[]> => {
      const { data } = await axiosInstance.get<AnnouncementResponse[]>(
        apiPath(`/announcements/feed`),
      );
      return data;
    },
  });
