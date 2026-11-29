// AuditLog: query keys, request params and the small helpers its screens share.

import type { AuditLogResponse, AuditLogSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `auditLogKeys.all`. */
export const auditLogKeys = {
  all: ["auditLog"] as const,
  recent: () => [...auditLogKeys.all, "recent"] as const,
  lists: () => [...auditLogKeys.all, "list"] as const,
  list: (params?: object) => [...auditLogKeys.lists(), params ?? {}] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toAuditLogParams = (params?: AuditLogSearchParams): Partial<AuditLogSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<AuditLogSearchParams>;
};
