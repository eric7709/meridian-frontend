import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import { useBranchStore } from "@/features/branch/hooks/useBranchStore";
import type { UserResponse } from "../types";
import { userKeys } from "../utils";

/** Branch administrators and superadmins; follows the branch picked in the top bar. */
export const useAdministrators = () => {
  const branchId = useBranchStore((state) => state.selectedBranchId) || undefined;
  return useQuery({
    queryKey: userKeys.administrators(branchId),
    queryFn: async (): Promise<UserResponse[]> => {
      const { data } = await axiosInstance.get<UserResponse[]>(apiPath("/users/administrators"), {
        params: { branchId },
      });
      return data;
    },
  });
};
