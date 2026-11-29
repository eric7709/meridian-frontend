import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, toQueryParams } from "@/features/common/utils";
import { leaveRequestKeys } from "../utils";

export const useLeaveRequestOnLeave = () =>
  useQuery({
    queryKey: leaveRequestKeys.all,
    queryFn: async (): Promise<number> => {
      const { data } = await axiosInstance.get<number>(apiPath(`/staff/on-leave`));
      return data;
    },
  });
