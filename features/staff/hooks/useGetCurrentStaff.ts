import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { StaffResponse } from "../types";

export const useGetCurrentStaff = () => useQuery({
  queryKey: ["staff", "me"],
  queryFn: async (): Promise<StaffResponse> => {
    const { data } = await axiosInstance.get<StaffResponse>(apiPath("/staff/me"));
    return data;
  },
});
