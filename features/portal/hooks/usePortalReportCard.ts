import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { portalKeys } from "../utils";

export const usePortalReportCard = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (termId: number): Promise<Blob> => {
      const { data } = await axiosInstance.get<Blob>(apiPath(`/students/me/report-card.pdf`), {
        params: toQueryParams({ termId: termId }),
        responseType: "blob",
      });
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: portalKeys.all });
    },
  });
};
