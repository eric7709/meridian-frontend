import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { SubjectResponse, SubjectSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { subjectKeys } from "../utils";

export const useSearchSubjects = (params?: SubjectSearchParams) =>
  useQuery({
    queryKey: subjectKeys.list(params),
    queryFn: async (): Promise<PageResponse<SubjectResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<SubjectResponse>>(
        apiPath(`/subjects`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
