// features/common/utils.ts

/**
 * The full base URL for the API.
 * 
 * Change this when moving to production (e.g., to your deployed backend URL).
 * In production, use an environment variable:
 *   process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api'
 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api/meridian';

/**
 * Path prefix for every request.
 * 
 * Every backend endpoint lives under /api/meridian/*:
 *   API_BASE_URL              => "http://localhost:8080/api"
 *   API_ROOT                  => "/meridian"
 *   apiPath("/grading-scale") => "http://localhost:8080/api/meridian/grading-scale"
 */

export const apiPath = (path: string): string => {
  const newPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${newPath}`;
}

/** Drops empty values so URLs and query keys stay stable. */
export const toQueryParams = <T extends object>(
  params?: T,
): Record<string, string | number | boolean> => {
  const out: Record<string, string | number | boolean> = {};
  Object.entries(params ?? ({} as T)).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    out[key] = value as string | number | boolean;
  });
  return out;
};
/** Extra cache-key part so data loaded for one branch is never served for another. Empty when not scoped. */
export const branchKeyPart = (branchId: string | number | null | undefined): readonly unknown[] =>
  branchId === undefined ? [] : ['branch', branchId === null ? 'all' : String(branchId)];
