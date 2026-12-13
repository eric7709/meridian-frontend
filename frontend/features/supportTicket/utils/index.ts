// SupportTicket: query keys, request params and the small helpers its screens share.

import type { SupportTicketResponse, SupportTicketSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `supportTicketKeys.all`. */
export const supportTicketKeys = {
  all: ["supportTicket"] as const,
  lists: () => [...supportTicketKeys.all, "list"] as const,
  list: (params?: object) => [...supportTicketKeys.lists(), params ?? {}] as const,
  details: () => [...supportTicketKeys.all, "detail"] as const,
  detail: (id: number) => [...supportTicketKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toSupportTicketParams = (
  params?: SupportTicketSearchParams,
): Partial<SupportTicketSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<SupportTicketSearchParams>;
};

/** Human label for the status chip. */
export const supportTicketStatusLabel = (row: SupportTicketResponse): string =>
  String(row.status).replace(/_/g, " ");
