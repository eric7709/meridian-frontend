// SchoolSettings: query keys, request params and the small helpers its screens share.

import type { SchoolSettingsResponse, SchoolSettingsSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `schoolSettingsKeys.all`. */
export const schoolSettingsKeys = {
  all: ["schoolSettings"] as const,
  lists: () => [...schoolSettingsKeys.all, "list"] as const,
  list: (params?: object) => [...schoolSettingsKeys.lists(), params ?? {}] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toSchoolSettingsParams = (
  params?: SchoolSettingsSearchParams,
): Partial<SchoolSettingsSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<SchoolSettingsSearchParams>;
};

/** What to show in a table cell or a select option. */
export const schoolSettingsDisplayName = (row: SchoolSettingsResponse): string => row.name ?? "—";
