import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ClassRoomRequest, ClassRoomResponse } from "../types";
import { classroomKeys } from "../utils";

export const useCreateClassRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ payload, branchId }: { payload: ClassRoomRequest; branchId?: string | number | null }): Promise<ClassRoomResponse> => {
      const { data } = await axiosInstance.post<ClassRoomResponse>(apiPath(`/classes`), payload, { branchId });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: classroomKeys.all });
    },
  });
};
