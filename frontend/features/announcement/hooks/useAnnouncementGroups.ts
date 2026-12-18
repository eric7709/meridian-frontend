import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/shared/utils/axiosInstance";
import { apiPath, branchKeyPart } from "@/features/common/utils";
import type { BranchScopeOptions } from "@/features/common/types";
import type { AnnouncementGroup } from "../types";
import { announcementKeys } from "../utils";

/** Classes and teacher groups for the recipient picker. */
export const useAnnouncementGroups = (enabled = true, scope?: BranchScopeOptions) =>
  useQuery({
    queryKey: [...announcementKeys.all, "groups", ...branchKeyPart(scope?.branchId)] as const,
    enabled: enabled && (scope?.enabled ?? true),
    staleTime: 5 * 60 * 1000,
    queryFn: async (): Promise<AnnouncementGroup[]> => {
      const { data } = await axiosInstance.get<AnnouncementGroup[]>(apiPath(`/announcements/groups`), {
        branchId: scope?.branchId,
      });
      return data;
    },
  });
