import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ClassRoomResponse, ClassRoomSearchParams } from "../types";
import type { PageResponse } from "@/features/common/types";
import { classroomKeys } from "../utils";

export const useSearchClassRooms = (params?: ClassRoomSearchParams) =>
  useQuery({
    queryKey: classroomKeys.list(params),
    queryFn: async (): Promise<PageResponse<ClassRoomResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<ClassRoomResponse>>(
        apiPath(`/classes`),
        { params: toQueryParams(params) },
      );
      return data;
    },
  });
