// Subject: every type this feature exposes, plus the enums it owns.

/** string */
export const SubjectLevel_VALUES = ["JSS", "SS", "ALL"] as const;

/** SubjectRequest: Request body — @NotNull / @NotBlank fields are required */
export interface SubjectRequest {
  name?: string;
  code?: string;
  level?: string;
  departmentId?: number;
}

/** SubjectResponse: Response shape — treat fields as possibly absent */
export interface SubjectResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  code?: string;
  level?: string;
  departmentId?: number;
}

/** SubjectSearchParams: Search filters — everything optional */
export interface SubjectSearchParams {
  departmentId?: number;
  search?: string;
  level?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
