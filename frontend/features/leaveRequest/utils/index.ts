// LeaveRequest: query keys, request params and the small helpers its screens share.

import type { LeaveRequestResponse, LeaveRequestSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `leaveRequestKeys.all`. */
export const leaveRequestKeys = {
  all: ["leaveRequest"] as const,
  lists: () => [...leaveRequestKeys.all, "list"] as const,
  list: (params?: object) => [...leaveRequestKeys.lists(), params ?? {}] as const,
  details: () => [...leaveRequestKeys.all, "detail"] as const,
  detail: (id: number) => [...leaveRequestKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toLeaveRequestParams = (
  params?: LeaveRequestSearchParams,
): Partial<LeaveRequestSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<LeaveRequestSearchParams>;
};

/** Human label for the status chip. */
export const leaveRequestStatusLabel = (row: LeaveRequestResponse): string =>
  String(row.status).replace(/_/g, " ");
