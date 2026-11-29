// Department: query keys, request params and the small helpers its screens share.

import type { DepartmentResponse, DepartmentSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `departmentKeys.all`. */
export const departmentKeys = {
  all: ["department"] as const,
  lists: () => [...departmentKeys.all, "list"] as const,
  list: (params?: object) => [...departmentKeys.lists(), params ?? {}] as const,
  details: () => [...departmentKeys.all, "detail"] as const,
  detail: (id: number) => [...departmentKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toDepartmentParams = (
  params?: DepartmentSearchParams,
): Partial<DepartmentSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<DepartmentSearchParams>;
};

/** What to show in a table cell or a select option. */
export const departmentDisplayName = (row: DepartmentResponse): string => row.name ?? "—";
