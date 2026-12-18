// Dashboard: query keys and the small helpers its screens share.

import type { DashboardFilters, DashboardStats } from "../types";


/** Every cache key this feature uses; anything that changes a count invalidates `dashboardKeys.all`. */
export const dashboardKeys = {
  all: ["dashboard"] as const,
  stats: (filters?: DashboardFilters) => [...dashboardKeys.all, "stats", filters ?? {}] as const,
  enrollmentTrends: (years: number) => [...dashboardKeys.all, "enrollmentTrends", years] as const,

};

/** Turns the picker's state into request params; empty values are dropped by `toQueryParams`. */
export const dashboardFilterParams = (filters?: DashboardFilters) =>
  filters
    ? { sessionId: filters.sessionId, termId: filters.termId, from: filters.from, to: filters.to }
    : undefined;

/**
 * Percent of the fee target already collected, rounded to one decimal.
 * Returns null when no target is configured — render the total on its own instead of a percentage.
 */
export const percentOfTarget = (stats?: DashboardStats): number | null =>
  stats?.fees.percentOfTarget ?? null;

/** ₦142.5M / ₦1,248 / ₦980k — the compact form the cards use. */
export const formatNairaCompact = (amount?: number | null): string => {
  const value = amount ?? 0;
  if (Math.abs(value) >= 1_000_000_000) return `₦${(value / 1_000_000_000).toFixed(1)}B`;
  if (Math.abs(value) >= 1_000_000) return `₦${(value / 1_000_000).toFixed(1)}M`;
  if (Math.abs(value) >= 1_000) return `₦${Math.round(value / 1_000)}k`;
  return `₦${value.toLocaleString()}`;
};

/** Plain naira with separators, for tooltips and aria labels. */
export const formatNaira = (amount?: number | null): string =>
  `₦${(amount ?? 0).toLocaleString("en-NG")}`;