import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SubjectHistoryRow } from "@/features/student/types";
import { portalKeys } from "../utils";

export const usePortalSubjectHistory = (subjectId?: number) =>
  useQuery({
    queryKey: portalKeys.detail(subjectId ?? 0),
    queryFn: async (): Promise<SubjectHistoryRow[]> => {
      const { data } = await axiosInstance.get<SubjectHistoryRow[]>(
        apiPath(`/students/me/results/subject/${subjectId}`),
      );
      return data;
    },
    enabled: Boolean(subjectId),
  });
