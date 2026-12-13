// TeachingAssignment: query keys, request params and the small helpers its screens share.

import type { TeachingAssignmentResponse, TeachingAssignmentSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `teachingAssignmentKeys.all`. */
export const teachingAssignmentKeys = {
  all: ["teachingAssignment"] as const,
  lists: () => [...teachingAssignmentKeys.all, "list"] as const,
  list: (params?: object) => [...teachingAssignmentKeys.lists(), params ?? {}] as const,
  details: () => [...teachingAssignmentKeys.all, "detail"] as const,
  detail: (id: number) => [...teachingAssignmentKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toTeachingAssignmentParams = (
  params?: TeachingAssignmentSearchParams,
): Partial<TeachingAssignmentSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<TeachingAssignmentSearchParams>;
};
