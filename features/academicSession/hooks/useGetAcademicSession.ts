import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { AcademicSessionResponse } from "../types";
import { academicSessionKeys } from "../utils";

export const useGetAcademicSession = (id?: number) =>
  useQuery({
    queryKey: academicSessionKeys.detail(id ?? 0),
    queryFn: async (): Promise<AcademicSessionResponse> => {
      const { data } = await axiosInstance.get<AcademicSessionResponse>(apiPath(`/sessions/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
