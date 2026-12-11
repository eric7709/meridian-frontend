// Enrollment: every type this feature exposes, plus the enums it owns.

/** EnrollmentRequest: Request body — @NotNull / @NotBlank fields are required */
export interface EnrollmentRequest {
  enrolledOn?: string;
  studentId?: number;
  classId?: number;
  sessionId?: number;
}

/** EnrollmentResponse: Response shape — treat fields as possibly absent */
export interface EnrollmentResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  enrolledOn?: string;
  studentId?: number;
  classId?: number;
  classRoomName?: string;
  sessionId?: number;
  sessionLabel?: string;
  studentName?: string;
  studentNo?: string;
  className?: string;
}

/** EnrollmentSearchParams: Search filters — everything optional */
export interface EnrollmentSearchParams {
  search?: string;
  minEnrolledOn?: string;
  maxEnrolledOn?: string;
  classId?: number;
  sessionId?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** PromoteRequest: Request body — @NotNull / @NotBlank fields are required */
export interface PromoteRequest {
  fromSessionId?: number;
  toSessionId?: number;
  fromClassId?: number;
  toClassId?: number;
  studentIds?: number[];
}
