import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ClassRoomRequest, ClassRoomResponse } from "../types";
import { classroomKeys } from "../utils";

export const useUpdateClassRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      id: number;
      payload: ClassRoomRequest;
    }): Promise<ClassRoomResponse> => {
      const { data } = await axiosInstance.put<ClassRoomResponse>(
        apiPath(`/classes/${vars.id}`),
        vars.payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: classroomKeys.all });
    },
  });
};
