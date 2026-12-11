import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { MySubject } from "@/features/teachingAssignment/types";
import { portalKeys } from "../utils";

export const usePortalSubjects = (params?: { session?: string }) =>
  useQuery({
    queryKey: portalKeys.teacherSubjects(params),
    queryFn: async (): Promise<MySubject[]> => {
      const { data } = await axiosInstance.get<MySubject[]>(apiPath(`/teachers/me/subjects`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
