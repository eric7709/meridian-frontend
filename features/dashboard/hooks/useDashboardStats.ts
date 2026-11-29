import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import { dashboardKeys } from "../utils";
import { DashboardStats } from "../types";

// hook
export const useDashboardStats = () =>
  useQuery({
    queryKey: dashboardKeys.stats(),
    queryFn: async (): Promise<DashboardStats> => {
      const { data } = await axiosInstance.get<DashboardStats>(apiPath("/dashboard/stats"));
      return data;
    },
  });