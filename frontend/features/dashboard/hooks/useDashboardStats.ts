import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { dashboardFilterParams, dashboardKeys } from "../utils";
import type { DashboardFilters, DashboardStats } from "../types";

/**
 * With no filters the server shows the current term (what the admin profile relies on).
 * Pass filters to scope the cards; `enabled` lets a screen wait until its defaults are known.
 */
export const useDashboardStats = (filters?: DashboardFilters, enabled = true) =>
  useQuery({
    queryKey: dashboardKeys.stats(filters),
    enabled,
    placeholderData: keepPreviousData,
    // The cards add up changes from many parts of the app, so rather than wiring an event to each one
    // they are simply refreshed every minute while the tab is visible (and when you come back to it).
    refetchInterval: 60_000,
    queryFn: async (): Promise<DashboardStats> => {
      const { data } = await axiosInstance.get<DashboardStats>(apiPath("/dashboard/stats"), {
        params: toQueryParams(dashboardFilterParams(filters)),
      });
      return data;
    },
  });
