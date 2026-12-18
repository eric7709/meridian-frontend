import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AnnouncementRequest, AnnouncementResponse } from "../types";
import { announcementKeys } from "../utils";

export const useUpdateAnnouncement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: AnnouncementRequest;
    }): Promise<AnnouncementResponse> => {
      const { data } = await axiosInstance.put<AnnouncementResponse>(
        apiPath(`/announcements/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: announcementKeys.all });
    },
  });
};
