import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { PageResponse } from "@/features/common/types";
import type { NotificationResponse } from "../types";
import { notificationKeys } from "../utils";

/** The live stream pushes changes; this slow poll only covers a dropped connection. */
const POLL_MS = 5 * 60_000;

export const useNotifications = (enabled = true) =>
  useQuery({
    queryKey: notificationKeys.list(false),
    enabled,
    refetchInterval: POLL_MS,
    queryFn: async (): Promise<PageResponse<NotificationResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<NotificationResponse>>(apiPath("/notifications"), {
        params: { page: 1, limit: 15 },
      });
      return data;
    },
  });

export const useUnreadNotificationCount = () =>
  useQuery({
    queryKey: notificationKeys.unread(),
    refetchInterval: POLL_MS,
    queryFn: async (): Promise<number> => {
      const { data } = await axiosInstance.get<{ count: number }>(apiPath("/notifications/unread-count"));
      return data.count;
    },
  });

export const useMarkNotificationRead = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => (await axiosInstance.post(apiPath(`/notifications/${id}/read`))).data,
    onSuccess: () => void client.invalidateQueries({ queryKey: notificationKeys.all }),
  });
};

export const useMarkAllNotificationsRead = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async () => (await axiosInstance.post(apiPath("/notifications/read-all"))).data,
    onSuccess: () => void client.invalidateQueries({ queryKey: notificationKeys.all }),
  });
};
