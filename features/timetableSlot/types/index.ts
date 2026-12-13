// TimetableSlot: every type this feature exposes, plus the enums it owns.

/** DayOfWeek */
export type DayOfWeek = "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY";
export const DayOfWeek_VALUES = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"] as const;

/** SlotRequest: Request body — @NotNull / @NotBlank fields are required */
export interface SlotRequest {
  assignmentId?: number;
  assignmentIds?: number[];
  termId?: number;
  dayOfWeek?: DayOfWeek;
  startTime?: string;
  endTime?: string;
  room?: string;
  /** The admin confirmed removing the teacher's other lesson at this time. */
  replaceConflict?: boolean;
}

/** TimetableSlotRequest: Request body — @NotNull / @NotBlank fields are required */
export interface TimetableSlotRequest {
  dayOfWeek?: DayOfWeek;
  startTime?: string;
  endTime?: string;
  room?: string;
  assignmentId?: number;
  assignmentIds?: number[];
  termId?: number;
}

/** TimetableSlotResponse: Response shape — treat fields as possibly absent */
export interface TimetableSlotResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  dayOfWeek?: DayOfWeek;
  startTime?: string;
  endTime?: string;
  room?: string;
  assignmentId?: number;
  termId?: number;
  subjectName?: string;
  className?: string;
  teacherName?: string;
  teacherNames?: string[];
  assignmentIds?: number[];
}

/** TimetableSlotSearchParams: Search filters — everything optional */
export interface TimetableSlotSearchParams {
  search?: string;
  assignmentId?: number;
  termId?: number;
  dayOfWeek?: DayOfWeek;
  room?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

export type Level = 'JSS1' | 'JSS2' | 'JSS3' | 'SS1' | 'SS2' | 'SS3'; // match your Java Level enum

export interface ClassRoom {
  id: number;
  createdAt: string; // LocalDateTime serialises to an ISO string, e.g. "2026-09-01T08:00:00"
  updatedAt: string;
  name: string;
  level: Level;
  arm: string;
  formTeacherId: number | null;
  sessionId: number;
  sessionLabel: string;
  formTeacherName: string | null;
}

export interface TimetableSlot {
  id: number;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  room: string | null;
  assignmentId: number;
  termId: number;
  teacherName: string;
  subjectName: string;
  className: string;
  termName: string;
}

export interface CreateTimetableSlotRequest {
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
  room?: string;
  assignmentId: number;
  assignmentIds?: number[];
  termId: number;
}
/** Server-validated availability for a proposed slot. */
export interface TeacherConflict {
  slotId: number;
  teacherName: string;
  className: string;
  subjectName: string;
  dayOfWeek: DayOfWeek;
  startTime: string;
  endTime: string;
}

export interface SlotAvailabilityResponse {
  /** False only when the class or room is taken. A busy teacher does not make it false. */
  available: boolean;
  reason: string | null;
  /** The teacher's other lessons at this time; saving can replace them after confirmation. */
  teacherConflicts: TeacherConflict[];
}
