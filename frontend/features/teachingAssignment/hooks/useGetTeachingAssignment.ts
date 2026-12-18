import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { TeachingAssignmentResponse } from "../types";
import { teachingAssignmentKeys } from "../utils";

export const useGetTeachingAssignment = (id?: number) =>
  useQuery({
    queryKey: teachingAssignmentKeys.detail(id ?? 0),
    queryFn: async (): Promise<TeachingAssignmentResponse> => {
      const { data } = await axiosInstance.get<TeachingAssignmentResponse>(
        apiPath(`/assignments/${id}`),
      );
      return data;
    },
    enabled: Boolean(id),
  });
