// TermReport: every type this feature exposes, plus the enums it owns.

import type { TermName } from "@/features/term/types";

/** TermReportRequest: Request body — @NotNull / @NotBlank fields are required */
export interface TermReportRequest {
  average?: number;
  classPosition?: number;
  classSize?: number;
  formTeacherRemark?: string;
  studentId?: number;
  termId?: number;
  remarkById?: number;
}

/** TermReportResponse: Response shape — treat fields as possibly absent */
export interface TermReportResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  average?: number;
  classPosition?: number;
  classSize?: number;
  formTeacherRemark?: string;
  studentId?: number;
  termId?: number;
  remarkById?: number;
  studentName?: string;
  studentNo?: string;
  termName?: TermName;
  sessionLabel?: string;
  remarkByName?: string;
}

/** TermReportSearchParams: Search filters — everything optional */
export interface TermReportSearchParams {
  search?: string;
  studentId?: number;
  termId?: number;
  minAverage?: number;
  maxAverage?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** RemarkRequest: Request body — @NotNull / @NotBlank fields are required */
export interface RemarkRequest {
  remark: string;
}
