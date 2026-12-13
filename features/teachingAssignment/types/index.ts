// TeachingAssignment: every type this feature exposes, plus the enums it owns.

/** MyStudentRow: Response shape — treat fields as possibly absent */
export interface MyStudentRow {
  studentId?: number;
  studentNo?: string;
  studentName?: string;
  classId?: number;
  className?: string;
  subjectName?: string;
}

/** MySubject: Response shape — treat fields as possibly absent */
export interface MySubject {
  assignmentId?: number;
  subjectId?: number;
  subjectName?: string;
  subjectCode?: string;
  classId?: number;
  className?: string;
  sessionLabel?: string;
  studentCount?: number;
}

/** TeachingAssignmentRequest: Request body — @NotNull / @NotBlank fields are required */
export interface TeachingAssignmentRequest {
  teacherId?: number;
  subjectId?: number;
  classId?: number;
  sessionId?: number;
}

/** TeachingAssignmentResponse: Response shape — treat fields as possibly absent */
export interface TeachingAssignmentResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  teacherId?: number;
  subjectId?: number;
  classId?: number;
  branchId?: number;
  branchName?: string;
  sessionId?: number;
  teacherName?: string;
  subjectName?: string;
  subjectCode?: string;
  className?: string;
}

/** TeachingAssignmentSearchParams: Search filters — everything optional */
export interface TeachingAssignmentSearchParams {
  search?: string;
  teacherId?: number;
  subjectId?: number;
  classRoomId?: number;
  sessionId?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

export interface BulkTeachingAssignmentRequest {
  teacherIds: number[];
  subjectId: number;
  classId: number;
  sessionId: number;
}

/** `skipped` lists teachers who already had this assignment. */
export interface BulkTeachingAssignmentResult {
  created: number;
  skipped: string[];
}
