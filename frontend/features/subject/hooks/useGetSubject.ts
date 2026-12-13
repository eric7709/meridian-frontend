import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SubjectResponse } from "../types";
import { subjectKeys } from "../utils";

export const useGetSubject = (id?: number) =>
  useQuery({
    queryKey: subjectKeys.detail(id ?? 0),
    queryFn: async (): Promise<SubjectResponse> => {
      const { data } = await axiosInstance.get<SubjectResponse>(apiPath(`/subjects/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
