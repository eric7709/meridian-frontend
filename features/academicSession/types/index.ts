// AcademicSession: every type this feature exposes, plus the enums it owns.

/** AcademicSessionRequest: Request body — @NotNull / @NotBlank fields are required */
export interface AcademicSessionRequest {
  label?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
}

/** AcademicSessionResponse: Response shape — treat fields as possibly absent */
export interface AcademicSessionResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  label?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
}

/** AcademicSessionSearchParams: Search filters — everything optional */
export interface AcademicSessionSearchParams {
  search?: string;
  isCurrent?: boolean;
  minStartDate?: string;
  maxStartDate?: string;
  minEndDate?: string;
  maxEndDate?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
