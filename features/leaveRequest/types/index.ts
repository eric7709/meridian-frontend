// LeaveRequest: every type this feature exposes, plus the enums it owns.

/** LeaveStatus */
export type LeaveStatus = "PENDING" | "APPROVED" | "REJECTED";
export const LeaveStatus_VALUES = ["PENDING", "APPROVED", "REJECTED"] as const;

/** LeaveRequest: Request body — @NotNull / @NotBlank fields are required */
export interface LeaveRequest {
  staffId?: number;
  fromDate?: string;
  toDate?: string;
  reason?: string;
  status?: LeaveStatus;
}

/** LeaveRequestRequest: Request body — @NotNull / @NotBlank fields are required */
export interface LeaveRequestRequest {
  fromDate?: string;
  toDate?: string;
  reason?: string;
  status?: LeaveStatus;
  staffId?: number;
}

/** LeaveRequestResponse: Response shape — treat fields as possibly absent */
export interface LeaveRequestResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  fromDate?: string;
  toDate?: string;
  reason?: string;
  status?: LeaveStatus;
  staffId?: number;
  staffName?: string;
  staffNo?: string;
}

/** LeaveRequestSearchParams: Search filters — everything optional */
export interface LeaveRequestSearchParams {
  search?: string;
  staffId?: number;
  status?: LeaveStatus;
  minFromDate?: string;
  maxFromDate?: string;
  minToDate?: string;
  maxToDate?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
