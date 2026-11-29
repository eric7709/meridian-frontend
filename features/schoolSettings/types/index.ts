// SchoolSettings: every type this feature exposes, plus the enums it owns.

import type { TermName } from "@/features/term/types";

/** ModulesRequest: Request body — @NotNull / @NotBlank fields are required */
export interface ModulesRequest {
  departmentsEnabled?: boolean;
  feesEnabled?: boolean;
}

/** SchoolSettingsRequest: Request body — @NotNull / @NotBlank fields are required */
export interface SchoolSettingsRequest {
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: string;
  logoUrl?: string;
  departmentsEnabled?: boolean;
  feesEnabled?: boolean;
  notificationPrefs?: string;
  currentTermId?: number;
}

/** SchoolSettingsResponse: Response shape — treat fields as possibly absent */
export interface SchoolSettingsResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: string;
  logoUrl?: string;
  departmentsEnabled?: boolean;
  feesEnabled?: boolean;
  notificationPrefs?: string;
  currentTermId?: number;
  currentTermName?: TermName;
  currentSessionLabel?: string;
}

/** SchoolSettingsSearchParams: Search filters — everything optional */
export interface SchoolSettingsSearchParams {
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
