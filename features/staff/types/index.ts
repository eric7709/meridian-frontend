// Staff: every type this feature exposes, plus the enums it owns.

/** EmploymentType */
export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACT";
export const EmploymentType_VALUES = ["FULL_TIME", "PART_TIME", "CONTRACT"] as const;

/** StaffRole */
export type StaffRole = "TEACHER" | "ADMIN" | "IT_SUPPORT" | "PRINCIPAL";
export const StaffRole_VALUES = ["TEACHER", "ADMIN", "IT_SUPPORT", "PRINCIPAL"] as const;

/** StaffRequest: Request body — @NotNull / @NotBlank fields are required */
export interface StaffRequest {
  staffNo?: string;
  staffRole?: StaffRole;
  employmentType?: EmploymentType;
  phone?: string;
  userId?: number;
  departmentId?: number;
}

/** StaffResponse: Response shape — treat fields as possibly absent */
export interface StaffResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  staffNo?: string;
  staffRole?: StaffRole;
  employmentType?: EmploymentType;
  phone?: string;
  userId?: number;
  userFullName?: string;
  departmentId?: number;
  departmentName?: string;
  userEmail?: string;
  imageUrl?: string;
  nationality?: string;
  stateOfOrigin?: string;
  lgaOfOrigin?: string;
  religion?: string;
  homeAddress?: string;
  branchId?: number;
  branchName?: string;
}

/** StaffSearchParams: Search filters — everything optional */
export interface StaffSearchParams {
  search?: string;
  departmentId?: number;
  staffRole?: StaffRole;
  employmentType?: EmploymentType;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** Registration request — the server creates the user account and staff number. */
export interface StaffRegistrationRequest {
  email: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  staffRole: StaffRole;
  employmentType: EmploymentType;
  phone?: string;
  departmentId?: number;
  branchId?: number;
  nationality?: string;
  stateOfOrigin?: string;
  lgaOfOrigin?: string;
  religion?: string;
  homeAddress?: string;
}
