// Auth: query keys, request params and the small helpers its screens share.

import type { ForgotPasswordResponse } from "../types";

/** Every cache key this feature uses; mutations invalidate `authKeys.all`. */
export const authKeys = {
  all: ["auth"] as const,
  me: ["auth", "me"] as const,
  lists: () => [...authKeys.all, "list"] as const,
  list: (params?: object) => [...authKeys.lists(), params ?? {}] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toAuthParams = (
  params?: Record<string, unknown>,
): Partial<Record<string, unknown>> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<Record<string, unknown>>;
};
