// ResultSheet: every type this feature exposes, plus the enums it owns.

import type { TermName } from "@/features/term/types";

/** ResultSheetStatus */
export type ResultSheetStatus = "DRAFT" | "PENDING" | "APPROVED" | "REJECTED";
export const ResultSheetStatus_VALUES = ["DRAFT", "PENDING", "APPROVED", "REJECTED"] as const;

/** RejectSheetRequest: Request body — @NotNull / @NotBlank fields are required */
export interface RejectSheetRequest {
  reason?: string;
}

/** ResultSheetDraftRequest: Request body — @NotNull / @NotBlank fields are required */
export interface ResultSheetDraftRequest {
  assignmentId?: number;
  termId?: number;
}

/** ResultSheetRequest: Request body — @NotNull / @NotBlank fields are required */
export interface ResultSheetRequest {
  code?: string;
  status?: ResultSheetStatus;
  submittedAt?: string;
  reviewedAt?: string;
  rejectionReason?: string;
  assignmentId?: number;
  termId?: number;
  submittedById?: number;
  reviewedById?: number;
}

/** ResultSheetResponse: Response shape — treat fields as possibly absent */
export interface ResultSheetResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  code?: string;
  status?: ResultSheetStatus;
  submittedAt?: string;
  reviewedAt?: string;
  rejectionReason?: string;
  assignmentId?: number;
  termId?: number;
  submittedById?: number;
  reviewedById?: number;
  subjectName?: string;
  className?: string;
  teacherName?: string;
  termName?: TermName;
  sessionLabel?: string;
  submittedByName?: string;
  reviewedByName?: string;
}

/** ResultSheetSearchParams: Search filters — everything optional */
export interface ResultSheetSearchParams {
  search?: string;
  status?: ResultSheetStatus;
  classId?: number;
  sessionId?: number;
  teacherId?: number;
  termId?: number;
  minSubmittedAt?: string;
  maxSubmittedAt?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** ScoreRoster: Response shape — treat fields as possibly absent */
export interface ScoreRoster {
  sheetId?: number;
  code?: string;
  subjectName?: string;
  className?: string;
  termName?: string;
  status?: string;
  total?: number;
  marked?: number;
  notMarked?: number;
  average?: number;
  highest?: number;
  lowest?: number;
  rows?: ScoreRosterRow[];
}

/** ScoreRosterRow: Response shape — treat fields as possibly absent */
export interface ScoreRosterRow {
  studentId?: number;
  studentNo?: string;
  studentName?: string;
  ca?: number;
  exam?: number;
  total?: number;
  grade?: string;
  remark?: string;
  marked?: boolean;
}

/** UploadScoresResult: Response shape — treat fields as possibly absent */
export interface UploadScoresResult {
  saved?: number;
  errors?: string[];
}
