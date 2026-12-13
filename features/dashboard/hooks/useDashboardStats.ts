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
    queryFn: async (): Promise<DashboardStats> => {
      const { data } = await axiosInstance.get<DashboardStats>(apiPath("/dashboard/stats"), {
        params: toQueryParams(dashboardFilterParams(filters)),
      });
      return data;
    },
  });
