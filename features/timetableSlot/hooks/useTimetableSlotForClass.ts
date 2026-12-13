import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, branchKeyPart, toQueryParams } from "@/features/common/utils";
import type { BranchScopeOptions } from "@/features/common/types";
import type { TimetableSlotResponse } from "../types";
import { timetableSlotKeys } from "../utils";

export const useTimetableSlotForClass = (
  classId?: number,
  params?: { termId?: number },
  scope?: BranchScopeOptions,
) =>
  useQuery({
    // termId is part of the key so switching term refetches instead of showing the old term's slots.
    queryKey: [...timetableSlotKeys.detail(classId ?? 0), params?.termId ?? 0, ...branchKeyPart(scope?.branchId)],
    queryFn: async (): Promise<TimetableSlotResponse[]> => {
      const { data } = await axiosInstance.get<TimetableSlotResponse[]>(
        apiPath(`/classes/${classId}/timetable`),
        { params: toQueryParams(params), branchId: scope?.branchId },
      );
      return data;
    },
    enabled: Boolean(classId) && (scope?.enabled ?? true),
  });
