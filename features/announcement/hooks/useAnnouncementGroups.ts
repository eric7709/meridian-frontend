import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { AnnouncementGroup } from "../types";
import { announcementKeys } from "../utils";

/** Classes and teacher groups for the recipient picker. */
export const useAnnouncementGroups = (enabled = true) =>
  useQuery({
    queryKey: [...announcementKeys.all, "groups"] as const,
    enabled,
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<AnnouncementGroup[]> => {
      const { data } = await axiosInstance.get<AnnouncementGroup[]>(apiPath(`/announcements/groups`));
      return data;
    },
  });
