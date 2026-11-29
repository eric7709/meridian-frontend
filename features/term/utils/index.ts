// Term: query keys, request params and the small helpers its screens share.

import type { TermResponse, TermSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `termKeys.all`. */
export const termKeys = {
  all: ["term"] as const,
  lists: () => [...termKeys.all, "list"] as const,
  list: (params?: object) => [...termKeys.lists(), params ?? {}] as const,
  details: () => [...termKeys.all, "detail"] as const,
  detail: (id: number) => [...termKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toTermParams = (params?: TermSearchParams): Partial<TermSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<TermSearchParams>;
};

/** What to show in a table cell or a select option. */
export const termDisplayName = (row: TermResponse): string => row.name ?? "—";
