import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StudentResponse, StudentSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { studentKeys } from "../utils";

export const useSearchStudents = (params?: StudentSearchParams) =>
  useQuery({
    queryKey: studentKeys.list(params),
    queryFn: async (): Promise<PageResponse<StudentResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<StudentResponse>>(
        apiPath(`/students`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
