// User: query keys, request params and the small helpers its screens share.

import type { UserResponse, UserSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `userKeys.all`. */
export const userKeys = {
  all: ["user"] as const,
  lists: () => [...userKeys.all, "list"] as const,
  list: (params?: object) => [...userKeys.lists(), params ?? {}] as const,
  details: () => [...userKeys.all, "detail"] as const,
  detail: (id: number) => [...userKeys.details(), id] as const,
  /** Administrator accounts, optionally narrowed to one branch. */
  administrators: (branchId?: string) => [...userKeys.all, "administrators", branchId ?? ""] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toUserParams = (params?: UserSearchParams): Partial<UserSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<UserSearchParams>;
};

/** What to show in a table cell or a select option. */
export const userDisplayName = (row: UserResponse): string => row.fullName ?? "—";
