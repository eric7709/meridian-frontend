// ClassRoom: every type this feature exposes, plus the enums it owns.

/** Level */
export type Level = "JSS1" | "JSS2" | "JSS3" | "SS1" | "SS2" | "SS3";
export const Level_VALUES = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"] as const;

/** ClassRoomRequest: Request body — @NotNull / @NotBlank fields are required */
export interface ClassRoomRequest {
  name?: string;
  level?: Level;
  arm?: string;
  formTeacherId?: number;
  sessionId?: number;
}

/** ClassRoomResponse: Response shape — treat fields as possibly absent */
export interface ClassRoomResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  name?: string;
  level?: Level;
  arm?: string;
  formTeacherId?: number;
  sessionId?: number;
  sessionLabel?: string;
  formTeacherName?: string;
}

/** ClassRoomSearchParams: Search filters — everything optional */
export interface ClassRoomSearchParams {
  search?: string;
  level?: Level;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
