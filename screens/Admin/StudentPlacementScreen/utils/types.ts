export interface EnrollmentRequest {
  enrolledOn?: string;
  studentId?: number;
  classId?: number;
  sessionId?: number;
}

export interface EnrollmentResponse {
  id: number;
  createdAt: string;
  updatedAt: string;
  enrolledOn: string;
  studentId: number;
  classId: number;
  classRoomName: string;
  sessionId: number;
  sessionLabel: string;
  studentName: string;
  studentNo: string;
  className: string;
}

export interface PromoteRequest {
  fromSessionId: number;
  toSessionId: number;
  fromClassId: number;
  toClassId: number;
  studentIds: number[];
}
