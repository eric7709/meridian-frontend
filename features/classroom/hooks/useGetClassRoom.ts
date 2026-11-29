import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ClassRoomResponse } from "../types";
import { classroomKeys } from "../utils";

export const useGetClassRoom = (id?: number) =>
  useQuery({
    queryKey: classroomKeys.detail(id ?? 0),
    queryFn: async (): Promise<ClassRoomResponse> => {
      const { data } = await axiosInstance.get<ClassRoomResponse>(apiPath(`/classes/${id}`));
      return data;
    },
    enabled: Boolean(id),
  });
