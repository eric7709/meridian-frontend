// User: every type this feature exposes, plus the enums it owns.

/** Role */
export type Role = "STUDENT" | "TEACHER" | "PRINCIPAL" | "ADMIN" | "IT_SUPPORT" | "SUPERADMIN";

export const Role_VALUES = ["STUDENT", "TEACHER", "PRINCIPAL", "ADMIN", "IT_SUPPORT", "SUPERADMIN"] as const;

/** UserAccountRequest: Request body — @NotNull / @NotBlank fields are required */
export interface UserAccountRequest {
  identifier?: string;
  email?: string;
  password?: string;
  fullName?: string;
  role?: Role;
  active?: boolean;
  /** Which branch a new branch administrator will manage; null for a superadmin. */
  branchId?: number | null;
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
  branchId?: number | null;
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
  id: number | string;
  /** Assigned branch for branch users; intentionally undefined for superadmins. */
  branchId?: number;
  fullName: string;
  email: string;
  role: Role;
  superAdmin?: boolean;
}