import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath } from "@/features/common/utils";
import type { StartTermRequest, TermPlan, TermResponse } from "../types";
import { termKeys } from "../utils";

export const useTermPlan = () =>
  useQuery({
    queryKey: [...termKeys.all, "plan"],
    queryFn: async (): Promise<TermPlan> => (await axiosInstance.get<TermPlan>(apiPath("/terms/next-plan"))).data,
  });

/** The term whose name drives the header label: the active one. */
export const useActiveTerm = () =>
  useQuery({
    queryKey: [...termKeys.all, "active"],
    staleTime: 60_000,
    queryFn: async (): Promise<TermResponse | null> => {
      const { data } = await axiosInstance.get<{ data: TermResponse[] }>(apiPath("/terms"), {
        params: { isActive: true, page: 1, limit: 1 },
      });
      return data.data[0] ?? null;
    },
  });

export const useStartTerm = () => {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (payload: StartTermRequest): Promise<TermResponse> =>
      (await axiosInstance.post<TermResponse>(apiPath("/terms/start"), payload)).data,
    onSuccess: () => {
      // everything keyed on the term or session is now out of date
      void client.invalidateQueries();
    },
  });
};
