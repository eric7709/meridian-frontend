// TermReport: query keys, request params and the small helpers its screens share.

import type { TermReportResponse, TermReportSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `termReportKeys.all`. */
export const termReportKeys = {
  all: ["termReport"] as const,
  lists: () => [...termReportKeys.all, "list"] as const,
  list: (params?: object) => [...termReportKeys.lists(), params ?? {}] as const,
  details: () => [...termReportKeys.all, "detail"] as const,
  detail: (id: number) => [...termReportKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toTermReportParams = (
  params?: TermReportSearchParams,
): Partial<TermReportSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<TermReportSearchParams>;
};
