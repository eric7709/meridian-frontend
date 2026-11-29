import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AcademicSessionResponse, AcademicSessionSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { academicSessionKeys } from "../utils";

export const useSearchAcademicSessions = (params?: AcademicSessionSearchParams) =>
  useQuery({
    queryKey: academicSessionKeys.list(params),
    queryFn: async (): Promise<PageResponse<AcademicSessionResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<AcademicSessionResponse>>(
        apiPath(`/sessions`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
