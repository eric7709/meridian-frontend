// Attendance: every type this feature exposes, plus the enums it owns.

/** AttendanceStatus */
export type AttendanceStatus = "PRESENT" | "ABSENT" | "LATE";
export const AttendanceStatus_VALUES = ["PRESENT", "ABSENT", "LATE"] as const;

/** AttendanceEntry: Response shape — treat fields as possibly absent */
export interface AttendanceEntry {
  studentId?: number;
  status?: AttendanceStatus;
}

/** AttendanceRegisterRequest: Request body — @NotNull / @NotBlank fields are required */
export interface AttendanceRegisterRequest {
  termId?: number;
  classId?: number;
  date?: string;
  entries?: AttendanceEntry[];
}

/** AttendanceRegisterResponse: Response shape — treat fields as possibly absent */
export interface AttendanceRegisterResponse {
  termId?: number;
  termName?: string;
  sessionLabel?: string;
  date?: string;
  marked?: number;
  entries?: AttendanceRegisterRow[];
}

/** AttendanceRegisterRow: Response shape — treat fields as possibly absent */
export interface AttendanceRegisterRow {
  studentId?: number;
  studentNo?: string;
  studentName?: string;
  status?: AttendanceStatus;
}

/** AttendanceRequest: Request body — @NotNull / @NotBlank fields are required */
export interface AttendanceRequest {
  date?: string;
  status?: AttendanceStatus;
  studentId?: number;
  termId?: number;
}

/** AttendanceResponse: Response shape — treat fields as possibly absent */
export interface AttendanceResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  date?: string;
  status?: AttendanceStatus;
  studentId?: number;
  termId?: number;
  studentName?: string;
  studentNo?: string;
}

/** AttendanceSearchParams: Search filters — everything optional */
export interface AttendanceSearchParams {
  search?: string;
  studentId?: number;
  termId?: number;
  date?: string;
  status?: AttendanceStatus;
  minDate?: string;
  maxDate?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** AttendanceSummary: Response shape — treat fields as possibly absent */
export interface AttendanceSummary {
  termId?: number;
  daysMarked?: number;
  rows?: AttendanceSummaryRow[];
}

/** AttendanceSummaryRow: Response shape — treat fields as possibly absent */
export interface AttendanceSummaryRow {
  studentId?: number;
  studentNo?: string;
  studentName?: string;
  present?: number;
  absent?: number;
  late?: number;
  total?: number;
  percentage?: number;
}
