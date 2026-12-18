import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";

export interface ChangePasswordRequest { currentPassword: string; newPassword: string; }

export const useChangePassword = () => useMutation({
  mutationFn: async (payload: ChangePasswordRequest): Promise<void> => {
    await axiosInstance.post(apiPath("/auth/change-password"), payload);
  },
});
