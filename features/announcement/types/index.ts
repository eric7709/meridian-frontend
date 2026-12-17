// Announcement: every type this feature exposes, plus the enums it owns.

/** AnnouncementAudience */
export type AnnouncementAudience = "ALL" | "STUDENT" | "TEACHER" | "SPECIFIC" | "PREFECTS" | "CLASS_CAPTAINS" | "STUDENT_LEADERS";
export const AnnouncementAudience_VALUES = ["ALL", "STUDENT", "TEACHER", "SPECIFIC", "PREFECTS", "CLASS_CAPTAINS", "STUDENT_LEADERS"] as const;

/** A person an announcement is addressed to (audience SPECIFIC). */
export interface AnnouncementRecipient {
  id: number;
  fullName?: string;
  role?: "STUDENT" | "TEACHER" | "ADMIN" | "IT_SUPPORT";
}

/** A ready-made set of people: a class, a subject's teachers, ... */
export interface AnnouncementGroup {
  key: string;
  label: string;
  kind: "CLASS_STUDENTS" | "CLASS_TEACHERS" | "SUBJECT_TEACHERS" | "DEPARTMENT_TEACHERS";
  members: AnnouncementRecipient[];
}

/** AnnouncementRequest: Request body — @NotNull / @NotBlank fields are required */
export interface AnnouncementRequest {
  title?: string;
  content?: string;
  audience?: AnnouncementAudience;
  eventAt?: string;
  createdById?: number;
  /** Required when audience is SPECIFIC. */
  recipientIds?: number[];
}

/** AnnouncementResponse: Response shape — treat fields as possibly absent */
export interface AnnouncementResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  title?: string;
  content?: string;
  audience?: AnnouncementAudience;
  eventAt?: string;
  createdById?: number;
  createdByName?: string;
  /** Belongs to every branch; only a superadmin can edit or delete it. */
  schoolWide?: boolean;
  recipients?: AnnouncementRecipient[];
}

/** AnnouncementSearchParams: Search filters — everything optional */
export interface AnnouncementSearchParams {
  search?: string;
  audience?: AnnouncementAudience;
  minEventAt?: string;
  maxEventAt?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
