// Attendance: query keys, request params and the small helpers its screens share.

import type { AttendanceResponse, AttendanceSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `attendanceKeys.all`. */
export const attendanceKeys = {
  all: ["attendance"] as const,
  lists: () => [...attendanceKeys.all, "list"] as const,
  list: (params?: object) => [...attendanceKeys.lists(), params ?? {}] as const,
  today: (params?: object) => [...attendanceKeys.all, "today", params ?? {}] as const,
  summary: (params?: object) => [...attendanceKeys.all, "summary", params ?? {}] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toAttendanceParams = (
  params?: AttendanceSearchParams,
): Partial<AttendanceSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<AttendanceSearchParams>;
};

/** Human label for the status chip. */
export const attendanceStatusLabel = (row: AttendanceResponse): string =>
  String(row.status).replace(/_/g, " ");
