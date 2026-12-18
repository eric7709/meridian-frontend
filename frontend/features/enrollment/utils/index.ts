// Enrollment: query keys, request params and the small helpers its screens share.

import type { EnrollmentResponse, EnrollmentSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `enrollmentKeys.all`. */
export const enrollmentKeys = {
  all: ["enrollment"] as const,
  lists: () => [...enrollmentKeys.all, "list"] as const,
  list: (params?: object) => [...enrollmentKeys.lists(), params ?? {}] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toEnrollmentParams = (
  params?: EnrollmentSearchParams,
): Partial<EnrollmentSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<EnrollmentSearchParams>;
};
