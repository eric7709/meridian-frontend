// User: every type this feature exposes, plus the enums it owns.

/** Role */
export type Role = "STUDENT" | "TEACHER" | "ADMIN" | "IT_SUPPORT";

export const Role_VALUES = ["STUDENT", "TEACHER", "ADMIN", "IT_SUPPORT"] as const;

/** UserAccountRequest: Request body — @NotNull / @NotBlank fields are required */
export interface UserAccountRequest {
  identifier?: string;
  email?: string;
  password?: string;
  fullName?: string;
  role?: Role;
  active?: boolean;
}

/** UserRequest: Request body — @NotNull / @NotBlank fields are required */
export interface UserRequest {
  identifier?: string;
  email?: string;
  fullName?: string;
  role?: Role;
  active?: boolean;
  lastLoginAt?: string;
}

/** UserResponse: Response shape — treat fields as possibly absent */
export interface UserResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  identifier?: string;
  email?: string;
  fullName?: string;
  role?: Role;
  active?: boolean;
  lastLoginAt?: string;
  imageUrl?: string;
}

/** UserSearchParams: Search filters — everything optional */
export interface UserSearchParams {
  search?: string;
  role?: Role;
  active?: boolean;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

export interface LoginRequest {
  identifier: string;
  password: string;
  role: Role;
}


// ✅ After
export interface AuthUser {
  id: number | string;      // Accept both
  fullName: string;
  email: string;
  role: Role;
}