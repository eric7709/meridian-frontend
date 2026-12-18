// AuditLog: every type this feature exposes, plus the enums it owns.

/** AuditLogRequest: Request body — @NotNull / @NotBlank fields are required */
export interface AuditLogRequest {
  action?: string;
  entityType?: string;
  entityId?: number;
  summary?: string;
  actorId?: number;
}

/** AuditLogResponse: Response shape — treat fields as possibly absent */
export interface AuditLogResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  action?: string;
  entityType?: string;
  entityId?: number;
  summary?: string;
  actorId?: number;
  actorName?: string;
}

/** AuditLogSearchParams: Search filters — everything optional */
export interface AuditLogSearchParams {
  search?: string;
  action?: string;
  entityType?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}
