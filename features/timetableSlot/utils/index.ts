// TimetableSlot: query keys, request params and the small helpers its screens share.

import type { TimetableSlotResponse, TimetableSlotSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `timetableSlotKeys.all`. */
export const timetableSlotKeys = {
  all: ["timetableSlot"] as const,
  lists: () => [...timetableSlotKeys.all, "list"] as const,
  list: (params?: object) => [...timetableSlotKeys.lists(), params ?? {}] as const,
  myDay: (params?: object) => [...timetableSlotKeys.all, "myDay", params ?? {}] as const,
  details: () => [...timetableSlotKeys.all, "detail"] as const,
  detail: (id: number) => [...timetableSlotKeys.details(), id] as const,
  today: () => [...timetableSlotKeys.all, "me", "today"] as const,
  week: () => [...timetableSlotKeys.all, "me", "week"] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toTimetableSlotParams = (
  params?: TimetableSlotSearchParams,
): Partial<TimetableSlotSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<TimetableSlotSearchParams>;
};

/** "13:00:00" -> "13:00". Leaves anything else (including empty values) untouched. */
export const hhmm = (time?: string | null): string =>
  time ? time.replace(/^(\d{1,2}:\d{2})(:\d{2}(\.\d+)?)?$/, '$1') : '';
