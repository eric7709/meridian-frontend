import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SubjectHistoryRow } from "@/features/student/types";
import { portalKeys } from "../utils";

export const usePortalHistory = () =>
  useQuery({
    queryKey: portalKeys.history(),
    queryFn: async (): Promise<SubjectHistoryRow[]> => {
      const { data } = await axiosInstance.get<SubjectHistoryRow[]>(
        apiPath(`/students/me/results/history`),
      );
      return data;
    },
  });
