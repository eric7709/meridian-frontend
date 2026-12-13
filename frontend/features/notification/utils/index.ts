export const notificationKeys = {
  all: ["notification"] as const,
  list: (unreadOnly: boolean) => [...notificationKeys.all, "list", unreadOnly] as const,
  unread: () => [...notificationKeys.all, "unread"] as const,
};
