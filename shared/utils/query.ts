/** Drops empty values so URLs and query keys stay stable. */
export const toQueryParams = <T extends object>(
  params?: T,
): Record<string, string | number | boolean> => {
  const out: Record<string, string | number | boolean> = {};
  Object.entries(params ?? ({} as T)).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value as string | number | boolean;
  });
  return out;
};
