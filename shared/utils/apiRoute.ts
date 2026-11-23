/** Every controller is mounted under /api/meridian. */
export const API_ROOT = "/api/meridian";

/** Set API_ROOT to "" if your axiosInstance already carries the /api/meridian baseURL. */
export const apiPath = (path: string): string =>
  `${API_ROOT}${path.startsWith("/") ? path : `/${path}`}`;
