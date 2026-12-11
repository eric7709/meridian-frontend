import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { MyStudentRow } from "@/features/teachingAssignment/types";
import { portalKeys } from "../utils";

export const usePortalStudents = (params?: {
  search?: string;
  classId?: number;
  subjectId?: number;
}) =>
  useQuery({
    queryKey: portalKeys.teacherStudents(params),
    queryFn: async (): Promise<MyStudentRow[]> => {
      const { data } = await axiosInstance.get<MyStudentRow[]>(apiPath(`/teachers/me/students`), {
        params: toQueryParams(params),
      });
      return data;
    },
  });
