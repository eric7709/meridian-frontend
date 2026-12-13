// shared/utils/axiosInstance.ts
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { apiPath } from '@/features/common/utils';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';
import { useBranchStore } from '@/features/branch/hooks/useBranchStore';

declare module 'axios' {
  interface AxiosRequestConfig {
    /**
     * The branch this one request acts on (superadmin only; the server ignores it for everyone else).
     * `undefined` = whatever branch the top bar has selected; `null` or `''` = every branch.
     */
    branchId?: string | number | null;
  }
}

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';

const axiosInstance = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Bare client with no interceptors, so a failing refresh can't recurse.
const refreshClient = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Never try to refresh for these (a 401 here means bad credentials/token, not expiry).
const SKIP_REFRESH = /\/auth\/(login|refresh|logout|forgot-password|reset-password)/;

// Public auth calls must not carry an old token or branch: a stale one makes the server reject
// the sign-in itself, which looks exactly like a wrong password.
const PUBLIC_AUTH = /\/auth\/(login|refresh|forgot-password|reset-password)/;

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = (): Promise<string> => {
  if (!refreshPromise) {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return Promise.reject(new Error('No refresh token'));

    refreshPromise = refreshClient
      .post(apiPath('/auth/refresh'), { refreshToken })
      .then(({ data }) => {
        localStorage.setItem('token', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken); // rotated
        return data.accessToken as string;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

const endSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  useBranchStore.getState().clearSelectedBranch();
  useAuthStore.getState().clearUser();
  if (window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
};

axiosInstance.interceptors.request.use((config) => {
  if (typeof window !== 'undefined' && !PUBLIC_AUTH.test(config.url ?? '')) {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (config.branchId !== undefined) {
      // A form picked its own branch (or "all branches"): that beats the top bar for this request only.
      config.headers['X-Branch-Id'] = config.branchId === null ? '' : String(config.branchId);
    } else if (config.headers['X-Branch-Id'] === undefined) {
      const branch = useBranchStore.getState().selectedBranchId;
      if (branch) config.headers['X-Branch-Id'] = branch;
    }
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as RetryableConfig | undefined;
    const status = error.response?.status;

    if (
      typeof window !== 'undefined' &&
      status === 401 &&
      original &&
      !original._retry &&
      !SKIP_REFRESH.test(original.url ?? '')
    ) {
      original._retry = true;
      try {
        const token = await refreshAccessToken();
        original.headers.Authorization = `Bearer ${token}`;
        return axiosInstance(original);
      } catch (refreshError) {
        endSession();
        return Promise.reject(refreshError);
      }
    }

    const isAuthCall = SKIP_REFRESH.test(original?.url ?? '');
    if (status === 403 && !isAuthCall) console.error('Forbidden: no permission for this resource.');
    if (status && status >= 500) console.error('Server error.');
    if (!error.response && error.request) console.error('Network error: no response.');

    return Promise.reject(error);
  },
);

export default axiosInstance;