import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AnnouncementRequest, AnnouncementResponse } from "../types";
import { announcementKeys } from "../utils";

export const useCreateAnnouncement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ payload, branchId }: { payload: AnnouncementRequest; branchId?: string | number | null }): Promise<AnnouncementResponse> => {
      const { data } = await axiosInstance.post<AnnouncementResponse>(
        apiPath(`/announcements`),
        payload,
        { branchId },
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: announcementKeys.all });
    },
  });
};
