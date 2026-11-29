// Score: every type this feature exposes, plus the enums it owns.

/** ScoreEntryRequest: Request body — @NotNull / @NotBlank fields are required */
export interface ScoreEntryRequest {
  ca?: number;
  exam?: number;
  remark?: string;
}

/** ScoreRequest: Request body — @NotNull / @NotBlank fields are required */
export interface ScoreRequest {
  ca?: number;
  exam?: number;
  remark?: string;
  sheetId?: number;
  studentId?: number;
  gradeId?: number;
}

/** ScoreResponse: Response shape — treat fields as possibly absent */
export interface ScoreResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  ca?: number;
  exam?: number;
  total?: number;
  remark?: string;
  sheetId?: number;
  studentId?: number;
  gradeId?: number;
  studentName?: string;
  studentNo?: string;
  gradeCode?: string;
}

/** ScoreSearchParams: Search filters — everything optional */
export interface ScoreSearchParams {
  search?: string;
  sheetId?: number;
  studentId?: number;
  minCa?: number;
  maxCa?: number;
  minExam?: number;
  maxExam?: number;
  minTotal?: number;
  maxTotal?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
