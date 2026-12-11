// shared/utils/axiosInstance.ts
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { apiPath } from '@/features/common/utils';
import { useAuthStore } from '@/features/auth/hooks/useAuthStore';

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
  localStorage.removeItem('branchId');
  useAuthStore.getState().clearUser();
  if (window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
};

axiosInstance.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    const branch = localStorage.getItem('branchId');
    if (branch) config.headers['X-Branch-Id'] = branch;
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