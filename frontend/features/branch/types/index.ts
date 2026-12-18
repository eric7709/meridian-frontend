export interface Branch {
  id: number;
  name: string;
}

/** A branch as the Branches screen manages it (GET /branches/management). */
export interface BranchRecord {
  id: number;
  name: string;
  code?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  principalId?: number;
  principalName?: string;
  active?: boolean;
}

/** Request body for creating or updating a branch. */
export type BranchRequest = Omit<BranchRecord, 'id' | 'principalName'>;

/** A staff member who can be attached to a branch as its principal. */
export interface BranchPrincipal {
  id: number;
  fullName: string;
  identifier: string;
  email: string;
  role: string;
}
