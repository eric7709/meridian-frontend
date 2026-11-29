// Announcement: query keys, request params and the small helpers its screens share.

import type { AnnouncementResponse, AnnouncementSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `announcementKeys.all`. */
export const announcementKeys = {
  all: ["announcement"] as const,
  lists: () => [...announcementKeys.all, "list"] as const,
  list: (params?: object) => [...announcementKeys.lists(), params ?? {}] as const,
  details: () => [...announcementKeys.all, "detail"] as const,
  detail: (id: number) => [...announcementKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toAnnouncementParams = (
  params?: AnnouncementSearchParams,
): Partial<AnnouncementSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<AnnouncementSearchParams>;
};

/** What to show in a table cell or a select option. */
export const announcementDisplayName = (row: AnnouncementResponse): string => row.title ?? "—";
