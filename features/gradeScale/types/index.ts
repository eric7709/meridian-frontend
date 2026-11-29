// GradeScale: every type this feature exposes, plus the enums it owns.

/** GradeScaleRequest: Request body — @NotNull / @NotBlank fields are required */
export interface GradeScaleRequest {
  grade?: string;
  minScore?: number;
  maxScore?: number;
  remark?: string;
}

/** GradeScaleResponse: Response shape — treat fields as possibly absent */
export interface GradeScaleResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  grade?: string;
  minScore?: number;
  maxScore?: number;
  remark?: string;
}

/** GradeScaleSearchParams: Search filters — everything optional */
export interface GradeScaleSearchParams {
  search?: string;
  minMinScore?: number;
  maxMinScore?: number;
  minMaxScore?: number;
  maxMaxScore?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
