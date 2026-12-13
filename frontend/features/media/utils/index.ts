// Media: query keys, request params and the small helpers its screens share.

import type { ImageUploadResponse } from "../types";

/** Every cache key this feature uses; mutations invalidate `mediaKeys.all`. */
export const mediaKeys = {
  all: ["media"] as const,
  lists: () => [...mediaKeys.all, "list"] as const,
  list: (params?: object) => [...mediaKeys.lists(), params ?? {}] as const,
  details: () => [...mediaKeys.all, "detail"] as const,
  detail: (id: number) => [...mediaKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toMediaParams = (
  params?: Record<string, unknown>,
): Partial<Record<string, unknown>> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<Record<string, unknown>>;
};

/** Human label for the status chip. */
export const mediaStatusLabel = (row: ImageUploadResponse): string =>
  String(row.status).replace(/_/g, " ");
