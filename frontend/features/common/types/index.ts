// Types every feature shares. Anything entity-specific lives in that entity's own types.

/** The envelope every list endpoint returns. */
export interface PageResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/** Paging, sorting and free text — accepted (under these aliases) by every list endpoint. */
export interface PageParams {
  page?: number;
  limit?: number;
  /** free text, alias of `search` */
  q?: string;
  search?: string;
  sortBy?: string;
  /** alias of sortBy */
  sort?: string;
  sortDirection?: string;
  /** alias of sortDirection */
  order?: string;
}

/** Error body produced by the API's exception handler. */
export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}

export type SortDirection = "asc" | "desc";

/**
 * Lets a lookup follow the branch a form is working in, instead of the top-bar branch.
 * `branchId`: undefined = top-bar branch (default), null = every branch, otherwise that branch's id.
 */
export interface BranchScopeOptions {
  branchId?: string | number | null;
  enabled?: boolean;
}
