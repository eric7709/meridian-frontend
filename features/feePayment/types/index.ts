// FeePayment: every type this feature exposes, plus the enums it owns.

/** FeePaymentRequest: Request body — @NotNull / @NotBlank fields are required */
export interface FeePaymentRequest {
  amount?: number;
  paidOn?: string;
  reference?: string;
  studentId?: number;
  termId?: number;
}

/** FeePaymentResponse: Response shape — treat fields as possibly absent */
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
}

/** FeePaymentSearchParams: Search filters — everything optional */
export interface FeePaymentSearchParams {
  search?: string;
  studentId?: number;
  termId?: number;
  minAmount?: number;
  maxAmount?: number;
  minPaidOn?: string;
  maxPaidOn?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortDirection?: string;
}

/** FeeSummary: Response shape — treat fields as possibly absent */
export interface FeeSummary {
  termId?: number;
  collected?: number;
  payments?: number;
  studentsPaid?: number;
}
