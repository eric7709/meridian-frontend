import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { StudentResponse } from "../types";
import { studentKeys } from "../utils";

export const useGetStudent = (id?: number) =>
  useQuery({
    queryKey: studentKeys.detail(id ?? 0),
    queryFn: async (): Promise<StudentResponse> => {
      const { data } = await axiosInstance.get<StudentResponse>(apiPath(`/students/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
