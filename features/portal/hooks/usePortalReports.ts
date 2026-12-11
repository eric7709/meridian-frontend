import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TermReportResponse } from "@/features/termReport/types";
import { portalKeys } from "../utils";

export const usePortalReports = () =>
  useQuery({
    queryKey: portalKeys.reports(),
    queryFn: async (): Promise<TermReportResponse[]> => {
      const { data } = await axiosInstance.get<TermReportResponse[]>(
        apiPath(`/students/me/reports`),
      );
      return data;
    },
  });
