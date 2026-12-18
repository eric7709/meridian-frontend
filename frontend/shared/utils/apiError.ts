import { isAxiosError } from 'axios';
import type { ApiError } from '@/features/common/types';

/** Pulls the backend's `message` out of an error, with a readable fallback. */
export function getErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (isAxiosError<Partial<ApiError>>(error)) {
    if (!error.response) return 'Cannot reach the server. Check your connection.';
    return error.response.data?.message || fallback;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
