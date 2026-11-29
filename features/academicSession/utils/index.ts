// AcademicSession: query keys, request params and the small helpers its screens share.

import type { AcademicSessionResponse, AcademicSessionSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `academicSessionKeys.all`. */
export const academicSessionKeys = {
  all: ["academicSession"] as const,
  lists: () => [...academicSessionKeys.all, "list"] as const,
  list: (params?: object) => [...academicSessionKeys.lists(), params ?? {}] as const,
  details: () => [...academicSessionKeys.all, "detail"] as const,
  detail: (id: number) => [...academicSessionKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toAcademicSessionParams = (
  params?: AcademicSessionSearchParams,
): Partial<AcademicSessionSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<AcademicSessionSearchParams>;
};

/** What to show in a table cell or a select option. */
export const academicSessionDisplayName = (row: AcademicSessionResponse): string =>
  row.label ?? "—";
