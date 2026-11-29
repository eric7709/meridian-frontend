import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ImagePurpose, ImageUploadResponse } from "../types";
import { mediaKeys } from "../utils";

export const useMediaUploadNow = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (vars: {
      file: File;
      purpose?: ImagePurpose;
      userId?: number;
    }): Promise<ImageUploadResponse> => {
      const form = new FormData();
      form.append("file", vars.file);
      const { data } = await axiosInstance.post<ImageUploadResponse>(
        apiPath(`/uploads/images/sync`),
        form,
        { params: toQueryParams({ purpose: vars.purpose, userId: vars.userId }) },
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: mediaKeys.all });
    },
  });
};
