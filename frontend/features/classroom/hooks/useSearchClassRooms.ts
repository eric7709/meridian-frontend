import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, branchKeyPart, toQueryParams } from "@/features/common/utils";
import type { ClassRoomResponse, ClassRoomSearchParams } from "../types";
import type { BranchScopeOptions, PageResponse } from "@/features/common/types";
import { classroomKeys } from "../utils";

export const useSearchClassRooms = (params?: ClassRoomSearchParams, scope?: BranchScopeOptions) =>
  useQuery({
    queryKey: [...classroomKeys.list(params), ...branchKeyPart(scope?.branchId)],
    enabled: scope?.enabled ?? true,
    queryFn: async (): Promise<PageResponse<ClassRoomResponse>> => {
      const { data } = await axiosInstance.get<PageResponse<ClassRoomResponse>>(
        apiPath(`/classes`),
        { params: toQueryParams(params), branchId: scope?.branchId },
      );
      return data;
    },
  });
