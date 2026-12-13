// Staff: query keys, request params and the small helpers its screens share.

import type { StaffResponse, StaffSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `staffKeys.all`. */
export const staffKeys = {
  all: ["staff"] as const,
  lists: () => [...staffKeys.all, "list"] as const,
  list: (params?: object) => [...staffKeys.lists(), params ?? {}] as const,
  details: () => [...staffKeys.all, "detail"] as const,
  detail: (id: number) => [...staffKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toStaffParams = (params?: StaffSearchParams): Partial<StaffSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<StaffSearchParams>;
};

/** What to show in a table cell or a select option. */
export const staffDisplayName = (row: StaffResponse): string => row.userFullName ?? "—";
