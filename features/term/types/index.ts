// Term: every type this feature exposes, plus the enums it owns.

/** TermName */
export type TermName = "FIRST" | "SECOND" | "THIRD";
export const TermName_VALUES = ["FIRST", "SECOND", "THIRD"] as const;

/** TermRequest: Request body — @NotNull / @NotBlank fields are required */
export interface TermRequest {
  name?: TermName;
  isActive?: boolean;
  allowTeacherSubmission?: boolean;
  allowStudentView?: boolean;
  isLocked?: boolean;
  sessionId?: number;
}

/** TermResponse: Response shape — treat fields as possibly absent */
export interface TermResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  name?: TermName;
  isActive?: boolean;
  allowTeacherSubmission?: boolean;
  allowStudentView?: boolean;
  isLocked?: boolean;
  sessionId?: number;
  sessionLabel?: string;
}

/** TermSearchParams: Search filters — everything optional */
export interface TermSearchParams {
  search?: string;
  name?: TermName;
  isActive?: boolean;
  isLocked?: boolean;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** What "start next term" would do right now. */
export interface TermPlan {
  currentTermId?: number;
  currentTermName?: TermName;
  currentSessionId?: number;
  currentSessionLabel?: string;
  nextTermName: TermName;
  needsNewSession: boolean;
  targetSessionLabel?: string;
  suggestedSessionLabel?: string;
  suggestedStartDate?: string;
  suggestedEndDate?: string;
}

export interface StartTermRequest {
  newSession?: { label: string; startDate: string; endDate: string };
}
