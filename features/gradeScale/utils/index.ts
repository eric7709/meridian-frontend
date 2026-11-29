// GradeScale: query keys, request params and the small helpers its screens share.

import type { GradeScaleResponse, GradeScaleSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `gradeScaleKeys.all`. */
export const gradeScaleKeys = {
  all: ["gradeScale"] as const,
  lists: () => [...gradeScaleKeys.all, "list"] as const,
  list: (params?: object) => [...gradeScaleKeys.lists(), params ?? {}] as const,
  details: () => [...gradeScaleKeys.all, "detail"] as const,
  detail: (id: number) => [...gradeScaleKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toGradeScaleParams = (
  params?: GradeScaleSearchParams,
): Partial<GradeScaleSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<GradeScaleSearchParams>;
};
