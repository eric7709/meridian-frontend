// Portal: query keys, request params and the small helpers its screens share.

/** Every cache key this feature uses; mutations invalidate `portalKeys.all`. */
export const portalKeys = {
  all: ["portal"] as const,
  lists: () => [...portalKeys.all, "list"] as const,
  list: (params?: object) => [...portalKeys.lists(), params ?? {}] as const,
  details: () => [...portalKeys.all, "detail"] as const,
  detail: (id: number) => [...portalKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toPortalParams = (
  params?: Record<string, unknown>,
): Partial<Record<string, unknown>> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<Record<string, unknown>>;
};
