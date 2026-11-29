// Student: every type this feature exposes, plus the enums it owns.

/** Gender */
export type Gender = "MALE" | "FEMALE";
export const Gender_VALUES = ["MALE", "FEMALE"] as const;

/** StudentStatus */
export type StudentStatus = "ACTIVE" | "SUSPENDED" | "GRADUATED";
export const StudentStatus_VALUES = ["ACTIVE", "SUSPENDED", "GRADUATED"] as const;

/** StudentRequest: Request body — @NotNull / @NotBlank fields are required */
export interface StudentRequest {
  studentNo?: string;
  gender?: Gender;
  dob?: string;
  phone?: string;
  guardianName?: string;
  guardianPhone?: string;
  status?: StudentStatus;
  userId?: number;
  currentClassId?: number;
}

/** StudentResponse: Response shape — treat fields as possibly absent */
export interface StudentResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  studentNo?: string;
  gender?: Gender;
  dob?: string;
  phone?: string;
  guardianName?: string;
  guardianPhone?: string;
  status?: StudentStatus;
  userId?: number;
  userFullName?: string;
  currentClassId?: number;
  currentClassName?: string;
  userEmail?: string;
  imageUrl?: string;
}

/** StudentResults: Response shape — treat fields as possibly absent */
export interface StudentResults {
  studentNo?: string;
  studentName?: string;
  sessionLabel?: string;
  term?: string;
  average?: number;
  terms?: StudentTermResult[];
}

/** StudentSearchParams: Search filters — everything optional */
export interface StudentSearchParams {
  search?: string;
  currentClassId?: number;
  status?: StudentStatus;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** StudentSubjectScore: Response shape — treat fields as possibly absent */
export interface StudentSubjectScore {
  subjectName?: string;
  subjectCode?: string;
  ca?: number;
  exam?: number;
  total?: number;
  grade?: string;
  remark?: string;
  classAverage?: number;
  position?: number;
}

/** StudentTermResult: Response shape — treat fields as possibly absent */
export interface StudentTermResult {
  term?: string;
  average?: number;
  classPosition?: number;
  classSize?: number;
  formTeacherRemark?: string;
  subjects?: StudentSubjectScore[];
}

/** SubjectHistoryRow: Response shape — treat fields as possibly absent */
export interface SubjectHistoryRow {
  sessionLabel?: string;
  term?: string;
  ca?: number;
  exam?: number;
  total?: number;
  grade?: string;
  remark?: string;
}
