import { isAxiosError } from 'axios';
import { API_BASE_URL } from '@/features/common/utils';

export interface LoginErrorInfo {
  /** What went wrong, in plain words. */
  message: string;
  /** Technical hint (status code or address) that helps when reporting the problem. */
  detail?: string;
}

/**
 * Turns any sign-in failure into a message that says what actually went wrong.
 * "Wrong password", "server not running" and "account blocked" need very different fixes,
 * so they must not all read "check your credentials".
 */
export function describeLoginError(error: unknown): LoginErrorInfo {
  if (isAxiosError<{ message?: string }>(error)) {
    const res = error.response;

    if (!res) {
      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        return { message: 'The server took too long to respond. Please try again.', detail: `${API_BASE_URL}/auth/login` };
      }
      return {
        message: "Can't reach the school server. Make sure the backend is running and allows requests from this site (CORS).",
        detail: `${API_BASE_URL}/auth/login`,
      };
    }

    const serverMessage = res.data?.message;
    const detail = `HTTP ${res.status}`;
    switch (res.status) {
      case 400:
        return { message: serverMessage || 'The sign-in request was rejected. Check the details you entered.', detail };
      case 401:
        return { message: serverMessage || 'Incorrect ID/email or password.', detail };
      case 403:
        return { message: serverMessage || 'This account is not allowed to sign in. It may be deactivated or locked.', detail };
      case 404:
        return { message: 'The sign-in service was not found. The API address may be wrong.', detail: `${API_BASE_URL}/auth/login · ${detail}` };
      case 423:
      case 429:
        return { message: serverMessage || 'Too many sign-in attempts. Wait a few minutes and try again.', detail };
      default:
        return {
          message: res.status >= 500 ? serverMessage || 'The server hit an error while signing you in.' : serverMessage || 'Sign-in failed.',
          detail,
        };
    }
  }

  // Errors thrown by our own code (for example an unsupported role) already carry a readable message.
  if (error instanceof Error && error.message) return { message: error.message };
  return { message: 'Sign-in failed. Please try again.' };
}
