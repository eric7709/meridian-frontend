// Subject: query keys, request params and the small helpers its screens share.

import type { SubjectResponse, SubjectSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `subjectKeys.all`. */
export const subjectKeys = {
  all: ["subject"] as const,
  lists: () => [...subjectKeys.all, "list"] as const,
  list: (params?: object) => [...subjectKeys.lists(), params ?? {}] as const,
  details: () => [...subjectKeys.all, "detail"] as const,
  detail: (id: number) => [...subjectKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toSubjectParams = (params?: SubjectSearchParams): Partial<SubjectSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<SubjectSearchParams>;
};

/** What to show in a table cell or a select option. */
export const subjectDisplayName = (row: SubjectResponse): string => row.name ?? "—";
