// ClassRoom: query keys, request params and the small helpers its screens share.

import type { ClassRoomResponse, ClassRoomSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `classroomKeys.all`. */
export const classroomKeys = {
  all: ["classroom"] as const,
  lists: () => [...classroomKeys.all, "list"] as const,
  list: (params?: object) => [...classroomKeys.lists(), params ?? {}] as const,
  details: () => [...classroomKeys.all, "detail"] as const,
  detail: (id: number) => [...classroomKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toClassRoomParams = (
  params?: ClassRoomSearchParams,
): Partial<ClassRoomSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<ClassRoomSearchParams>;
};

/** What to show in a table cell or a select option. */
export const classroomDisplayName = (row: ClassRoomResponse): string => row.name ?? "—";
