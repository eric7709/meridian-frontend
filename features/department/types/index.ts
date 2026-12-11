// Department: every type this feature exposes, plus the enums it owns.

/** DepartmentRequest: Request body — @NotNull / @NotBlank fields are required */
export type DepartmentType = "ACADEMIC" | "STAFF_ONLY";

export interface DepartmentRequest {
  name?: string;
  headStaffId?: number;
  /** Three digits, used inside admission numbers. */
  code?: string;
  /** ACADEMIC: students can join. STAFF_ONLY: groups staff only (Junior Secondary, IT, Senate, School Owner). */
  type?: DepartmentType;
}

/** DepartmentResponse: Response shape — treat fields as possibly absent */
export interface DepartmentResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  headStaffId?: number;
  headStaffName?: string;
  code?: string;
  type?: DepartmentType;
}

/** DepartmentSearchParams: Search filters — everything optional */
export interface DepartmentSearchParams {
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
  type?: DepartmentType;
}
