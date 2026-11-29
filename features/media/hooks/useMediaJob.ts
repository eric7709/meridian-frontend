import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import type { ImageUploadResponse } from "../types";
import { mediaKeys } from "../utils";

export const useMediaJob = (jobId?: number) =>
  useQuery({
    queryKey: mediaKeys.detail(jobId ?? 0),
    queryFn: async (): Promise<ImageUploadResponse> => {
      const { data } = await axiosInstance.get<ImageUploadResponse>(
        apiPath(`/uploads/images/${jobId}`),
      );
      return data;
    },
    enabled: Boolean(jobId),
  });
