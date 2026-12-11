// FeePayment: every type this feature exposes, plus the enums it owns.

export interface FeePaymentRequest {
  amount?: number;
  paidOn?: string;
  reference?: string;
  studentId?: number;
  termId?: number;
  /** 1, 2 or 3 payments; only read on a student's first payment of a term. */
  instalments?: number;
}

export interface FeePaymentResponse {
  id?: number;
  createdAt?: string;
  updatedAt?: string;
  amount?: number;
  paidOn?: string;
  reference?: string;
  studentId?: number;
  termId?: number;
  studentName?: string;
  studentNo?: string;
  fee?: number | null;
  plan?: number | null;
  instalmentNo?: number;
  balanceAfter?: number | null;
}

export interface FeePaymentSearchParams {
  search?: string;
  studentId?: number;
  termId?: number;
  sessionId?: number;
  classId?: number;
  minAmount?: number;
  maxAmount?: number;
  minPaidOn?: string;
  maxPaidOn?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

export interface FeeSummaryParams {
  termId?: number;
  sessionId?: number;
  classId?: number;
  minPaidOn?: string;
  maxPaidOn?: string;
}

export interface FeeSummary {
  termId?: number;
  sessionId?: number;
  classId?: number;
  minPaidOn?: string;
  maxPaidOn?: string;
  collected?: number;
  payments?: number;
  studentsPaid?: number;
  studentsPartPaid?: number;
  studentsUnpaid?: number;
  expected?: number;
  outstanding?: number;
  studentsWithoutFee?: number;
}

export type FeeStatus = "PAID" | "PART_PAID" | "UNPAID" | "NO_FEE";

export interface FeeBalance {
  studentId?: number;
  studentName?: string;
  studentNo?: string;
  classId?: number;
  className?: string;
  level?: string;
  termId?: number;
  expected?: number | null;
  paid?: number;
  balance?: number | null;
  status?: FeeStatus;
  plan?: number | null;
  paymentsMade?: number;
}

export interface FeeBalanceSearchParams {
  termId?: number;
  classId?: number;
  status?: FeeStatus;
  q?: string;
  page?: number;
  limit?: number;
}

export type ClassLevel = "JSS1" | "JSS2" | "JSS3" | "SS1" | "SS2" | "SS3";
export const CLASS_LEVELS: ClassLevel[] = ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"];

export interface FeeStructureItem { level: ClassLevel; amount: number | null }
export interface FeeStructureResponse { id?: number; termId?: number; level?: ClassLevel; amount?: number }
