// ResultSheet: query keys, request params and the small helpers its screens share.

import type { ResultSheetResponse, ResultSheetSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `resultSheetKeys.all`. */
export const resultSheetKeys = {
  all: ["resultSheet"] as const,
  lists: () => [...resultSheetKeys.all, "list"] as const,
  list: (params?: object) => [...resultSheetKeys.lists(), params ?? {}] as const,
  details: () => [...resultSheetKeys.all, "detail"] as const,
  detail: (id: number) => [...resultSheetKeys.details(), id] as const,
  /** Score roster for a sheet. Must differ from `detail`, which caches the sheet itself. */
  scores: (id: number, params?: object) => [...resultSheetKeys.all, "scores", id, params ?? {}] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toResultSheetParams = (
  params?: ResultSheetSearchParams,
): Partial<ResultSheetSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<ResultSheetSearchParams>;
};

/** Human label for the status chip. */
export const resultSheetStatusLabel = (row: ResultSheetResponse): string =>
  String(row.status).replace(/_/g, " ");
