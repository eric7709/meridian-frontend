'use client';

import { useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

/** Reads and writes URL query params. Empty values and 'all' remove the key. */
export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const replace = useCallback(
    (params: URLSearchParams) => {
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname],
  );

  const setParams = useCallback(
    (entries: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(entries).forEach(([key, value]) => {
        if (value === '' || value === 'all') params.delete(key);
        else params.set(key, value);
      });
      replace(params);
    },
    [searchParams, replace],
  );

  const setParam = useCallback((key: string, value: string) => setParams({ [key]: value }), [setParams]);

  const clearParams = useCallback(
    (keys: string[]) => {
      const params = new URLSearchParams(searchParams.toString());
      keys.forEach((k) => params.delete(k));
      replace(params);
    },
    [searchParams, replace],
  );

  return { searchParams, setParam, setParams, clearParams };
}
