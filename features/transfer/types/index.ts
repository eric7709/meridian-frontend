export interface StudentTransferRequest {
  studentIds: number[];
  toBranchId: number;
  toClassId: number;
}

export interface StaffTransferRequest {
  staffIds: number[];
  toBranchId: number;
}

export interface TransferResult {
  transferred: number;
  /** Anything that still has to be sorted out by hand. */
  notes: string[];
}

export interface TransferHistoryRow {
  id: number;
  transferredAt: string;
  type: 'Student' | 'Staff';
  name: string;
  fromBranch?: string;
  toBranch?: string;
  transferredBy?: string;
}
