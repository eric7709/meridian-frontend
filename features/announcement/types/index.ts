// Announcement: every type this feature exposes, plus the enums it owns.

/** AnnouncementAudience */
export type AnnouncementAudience = "ALL" | "STUDENT" | "TEACHER";
export const AnnouncementAudience_VALUES = ["ALL", "STUDENT", "TEACHER"] as const;

/** AnnouncementRequest: Request body — @NotNull / @NotBlank fields are required */
export interface AnnouncementRequest {
  title?: string;
  content?: string;
  audience?: AnnouncementAudience;
  eventAt?: string;
  createdById?: number;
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
