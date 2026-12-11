// SupportTicket: every type this feature exposes, plus the enums it owns.

/** TicketStatus */
export type TicketStatus = "OPEN" | "RESOLVED";
export const TicketStatus_VALUES = ["OPEN", "RESOLVED"] as const;

/** SupportTicketRequest: Request body — @NotNull / @NotBlank fields are required */
export interface SupportTicketRequest {
  issueType?: string;
  subject?: string;
  message?: string;
  status?: TicketStatus;
  userId?: number;
}

/** SupportTicketResponse: Response shape — treat fields as possibly absent */
export interface SupportTicketResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  issueType?: string;
  subject?: string;
  message?: string;
  status?: TicketStatus;
  userId?: number;
  userName?: string;
  userEmail?: string;
}

/** SupportTicketSearchParams: Search filters — everything optional */
export interface SupportTicketSearchParams {
  search?: string;
  issueType?: string;
  status?: TicketStatus;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
