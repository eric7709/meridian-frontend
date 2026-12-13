// Student: query keys, request params and the small helpers its screens share.

import type { StudentResponse, StudentSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `studentKeys.all`. */
export const studentKeys = {
  all: ["student"] as const,
  lists: () => [...studentKeys.all, "list"] as const,
  list: (params?: object) => [...studentKeys.lists(), params ?? {}] as const,
  details: () => [...studentKeys.all, "detail"] as const,
  detail: (id: number) => [...studentKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toStudentParams = (params?: StudentSearchParams): Partial<StudentSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<StudentSearchParams>;
};

/** What to show in a table cell or a select option. */
export const studentDisplayName = (row: StudentResponse): string => row.userFullName ?? "—";

/** Human label for the status chip. */
export const studentStatusLabel = (row: StudentResponse): string =>
  String(row.status).replace(/_/g, " ");
