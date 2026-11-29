// Department: every type this feature exposes, plus the enums it owns.

/** DepartmentRequest: Request body — @NotNull / @NotBlank fields are required */
export interface DepartmentRequest {
  name?: string;
  headStaffId?: number;
}

/** DepartmentResponse: Response shape — treat fields as possibly absent */
export interface DepartmentResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  headStaffId?: number;
  headStaffName?: string;
}

/** DepartmentSearchParams: Search filters — everything optional */
export interface DepartmentSearchParams {
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
