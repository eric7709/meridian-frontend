// Score: query keys, request params and the small helpers its screens share.

import type { ScoreResponse, ScoreSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `scoreKeys.all`. */
export const scoreKeys = {
  all: ["score"] as const,
  lists: () => [...scoreKeys.all, "list"] as const,
  list: (params?: object) => [...scoreKeys.lists(), params ?? {}] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toScoreParams = (params?: ScoreSearchParams): Partial<ScoreSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<ScoreSearchParams>;
};
