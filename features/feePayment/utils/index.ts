// FeePayment: query keys, request params and the small helpers its screens share.

import type { FeePaymentResponse, FeePaymentSearchParams } from "../types";

/** Every cache key this feature uses; mutations invalidate `feePaymentKeys.all`. */
export const feePaymentKeys = {
  all: ["feePayment"] as const,
  lists: () => [...feePaymentKeys.all, "list"] as const,
  list: (params?: object) => [...feePaymentKeys.lists(), params ?? {}] as const,
  summaries: () => [...feePaymentKeys.all, "summary"] as const,
  summary: (params?: object) => [...feePaymentKeys.summaries(), params ?? {}] as const,
  details: () => [...feePaymentKeys.all, "detail"] as const,
  detail: (id: number) => [...feePaymentKeys.details(), id] as const,
};

/** Drops empty filters so the query key stays stable and the URL stays clean. */
export const toFeePaymentParams = (
  params?: FeePaymentSearchParams,
): Partial<FeePaymentSearchParams> => {
  const out: Record<string, unknown> = {};
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    out[key] = value;
  });
  return out as Partial<FeePaymentSearchParams>;
};
